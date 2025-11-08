"use client";

import { useState, useRef } from "react";
import "./page.scss";
import {
  useGetProjectsQuery,
  useAddProjectMutation,
  useDeleteProjectMutation,
  useUpdateProjectMutation,
} from "../services/projectsApi";

export default function DashboardPage() {
  const [title, setTitle] = useState("");
  const [capacity, setCapacity] = useState("");
  const [description, setDescription] = useState("");

  const [categories, setCategories] = useState([]);
  const [categoryPick, setCategoryPick] = useState("");
  const [categoryCustom, setCategoryCustom] = useState("");

  const [imageUrl, setImageUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isUploadingVideo, setIsUploadingVideo] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const ffmpegRef = useRef(null);

  // ✅ RTK Query Hooks
  const {
    data: projects = [],
    isLoading,
    isFetching,
    refetch,
  } = useGetProjectsQuery();
  const [addProject, { isLoading: isAdding }] = useAddProjectMutation();
  const [deleteProject, { isLoading: isDeleting }] = useDeleteProjectMutation();
  const [updateProject, { isLoading: isUpdating }] = useUpdateProjectMutation();

  const MAX_FILE_MB = 40;

  const getPresignedUrl = async (file, folder = "projects") => {
    const res = await fetch("/api/upload-url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filename: file.name,
        contentType: file.type,
        folder,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || "presign failed");
    return data; // { uploadUrl, publicUrl, headers }
  };

  const uploadDirectToArvan = async (file, folder = "projects") => {
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > MAX_FILE_MB) {
      throw new Error(`حجم فایل ${sizeMB.toFixed(1)}MB از ۴۰MB بیشتر است`);
    }
    const { uploadUrl, publicUrl, headers } = await getPresignedUrl(
      file,
      folder
    );
    const put = await fetch(uploadUrl, { method: "PUT", headers, body: file });
    if (!put.ok) throw new Error(`PUT failed ${put.status}`);
    return publicUrl; // لینک نهایی عمومی
  };

  // نمونه استفاده در هندلرهای انتخاب فایل:
  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImage(true);
    try {
      const url = await uploadDirectToArvan(file, "projects");
      setImageUrl(url);
    } catch (err) {
      alert(err.message || "خطا در آپلود تصویر");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleVideoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingVideo(true);
    try {
      const url = await uploadDirectToArvan(file, "projects");
      setVideoUrl(url);
    } catch (err) {
      alert(err.message || "خطا در آپلود ویدیو");
    } finally {
      setIsUploadingVideo(false);
    }
  };

  const addPickedCategory = () => {
    if (!categoryPick) return;
    if (!categories.includes(categoryPick)) {
      setCategories((prev) => [...prev, categoryPick]);
    }
    setCategoryPick("");
  };

  const addCustomCategory = () => {
    const v = categoryCustom.trim();
    if (!v) return;
    if (!categories.includes(v)) {
      setCategories((prev) => [...prev, v]);
    }
    setCategoryCustom("");
  };

  const removeCategory = (c) => {
    setCategories((prev) => prev.filter((x) => x !== c));
  };

  const startEdit = (p) => {
    setIsEditing(true);
    setEditingId(p.numericId);
    setTitle(p.title || "");
    setCapacity(p.capacity || "");
    setDescription(p.description || "");
    if (Array.isArray(p.categories)) setCategories(p.categories);
    else if (p.category) setCategories([p.category]);
    else setCategories([]);
    setImageUrl(p.imageUrl || "");
    setVideoUrl(p.videoUrl || "");
    // اسکرول به فرم (اختیاری)
    window?.scrollTo({ top: 0, behavior: "smooth" });
  };

  // انصراف از ویرایش
  const cancelEdit = () => {
    setIsEditing(false);
    setEditingId(null);
    setTitle("");
    setCapacity("");
    setDescription("");
    setCategories([]);
    setCategoryPick("");
    setCategoryCustom("");
    setImageUrl("");
    setVideoUrl("");
  };

  // 🧩 افزودن پروژه
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !imageUrl) {
      alert("عنوان، توضیحات و تصویر الزامی است");
      return;
    }

    try {
      if (isEditing && editingId != null) {
        await updateProject({
          numericId: editingId,
          title,
          capacity,
          description,
          categories,
          imageUrl,
          videoUrl,
        }).unwrap();
        await refetch();
        alert("✅ پروژه ویرایش شد");
        cancelEdit();
      } else {
        await addProject({
          title,
          capacity,
          description,
          categories,
          imageUrl,
          videoUrl,
        }).unwrap();
        alert("✅ پروژه افزوده شد");
        cancelEdit();
      }
    } catch (err) {
      console.error(err);
      alert("❌ خطا در ذخیره پروژه");
    }
  };

  // ❌ حذف پروژه
  const handleDelete = async (num) => {
    if (!confirm("آیا از حذف این پروژه مطمئن هستید؟")) return;
    try {
      await deleteProject(num).unwrap();
      alert("🗑 پروژه حذف شد.");
    } catch {
      alert("❌ خطا در حذف پروژه");
    }
  };

  return (
    <main className="dashboard-shell">
      <div className="dashboard-heading">
        <h1>مدیریت پروژه‌ها</h1>
        <p>پروژه جدید اضافه کنید یا پروژه‌های موجود را مدیریت کنید.</p>
      </div>

      {/* فرم افزودن */}
      <form className="project-card" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>عنوان پروژه *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>ظرفیت</label>
            <input
              type="text"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
            />
          </div>
        </div>

        {/* دسته‌بندی چندگانه */}
        <div className="form-group">
          <label>دسته‌بندی‌ها</label>

          <div className="category-row">
            <select
              value={categoryPick}
              onChange={(e) => setCategoryPick(e.target.value)}
            >
              <option value="">-- انتخاب کنید --</option>
              <option value="صنایع غذایی">صنایع غذایی</option>
              <option value="اتوماسیون">اتوماسیون</option>
              <option value="ماشین آلات صنعتی بهداشتی">ماشین آلات صنعتی</option>
              <option value="خطوط تولید">خطوط تولید</option>
              <option value="سفارشی">سفارشی</option>
            </select>
            <button
              type="button"
              className="btn-chip-add"
              onClick={addPickedCategory}
            >
              افزودن
            </button>
          </div>

          <div className="category-row">
            <input
              placeholder="افزودن دستی..."
              value={categoryCustom}
              onChange={(e) => setCategoryCustom(e.target.value)}
            />
            <button
              type="button"
              className="btn-chip-add"
              onClick={addCustomCategory}
            >
              افزودن
            </button>
          </div>

          {categories.length > 0 && (
            <div className="chips">
              {categories.map((c) => (
                <span key={c} className="chip">
                  {c}
                  <button
                    type="button"
                    className="chip-x"
                    onClick={() => removeCategory(c)}
                    aria-label="remove"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="form-group upload-box">
          <label>عکس پروژه *</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {isUploadingImage && (
            <p className="uploading">در حال آپلود تصویر...</p>
          )}
          {imageUrl && (
            <img className="preview-img" src={imageUrl} alt="preview" />
          )}
        </div>

        <div className="form-group upload-box">
          <label>ویدیو پروژه (اختیاری)</label>
          <input type="file" accept="video/*" onChange={handleVideoChange} />
          {isUploadingVideo && (
            <p className="uploading">در حال تبدیل و آپلود ویدیو...</p>
          )}
          {videoUrl && (
            <video className="preview-video" src={videoUrl} controls />
          )}
        </div>

        <div className="form-group">
          <label>توضیحات *</label>
          <textarea
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
            disabled={isAdding || isUpdating}
          >
            {isEditing
              ? isUpdating
                ? "در حال ویرایش..."
                : "ویرایش پروژه"
              : isAdding
              ? "در حال افزودن..."
              : "افزودن پروژه"}
          </button>
          {isEditing && (
            <button
              type="button"
              className="btn-secondary"
              onClick={cancelEdit}
              style={{ marginInlineStart: 12 }}
            >
              انصراف از ویرایش
            </button>
          )}
        </div>
      </form>

      {/* بخش نمایش پروژه‌ها */}
      <section className="projects-list">
        <h2>پروژه‌های ثبت‌شده</h2>
        {isLoading || isFetching ? (
          <p className="loading">در حال بارگذاری...</p>
        ) : projects.length === 0 ? (
          <p className="empty">هیچ پروژه‌ای ثبت نشده است.</p>
        ) : (
          <div className="projects-grid">
            {projects.map((p) => (
              <div key={p._id} className="project-item">
                <img src={p.imageUrl} alt={p.title} />
                <div className="info">
                  <h3>{p.title}</h3>
                  <p>{p.description.slice(0, 100)}...</p>
                  <div className="actions">
                    <button className="btn-edit" onClick={() => startEdit(p)}>
                      ویرایش
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(p.numericId)}
                    >
                      حذف
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
