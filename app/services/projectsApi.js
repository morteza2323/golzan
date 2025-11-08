// app/services/projectsApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const projectsApi = createApi({
  reducerPath: "projectsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Projects"],

  endpoints: (builder) => ({
    // 📦 گرفتن همه پروژه‌ها
    getProjects: builder.query({
      query: () => "/projects",
      providesTags: ["Projects"],
    }),

    getProjectById: builder.query({
      query: (numericId) => `/projects/${numericId}`,
      providesTags: (r, e, id) => [{ type: "Projects", id }],
    }),

    // ➕ افزودن پروژه جدید
    addProject: builder.mutation({
      query: (newProject) => ({
        url: "/projects",
        method: "POST",
        body: newProject,
      }),
      invalidatesTags: ["Projects"], // بعد از افزودن → ری‌لود لیست
    }),

    // ❌ حذف پروژه
    deleteProject: builder.mutation({
      query: (numericId) => ({
        url: `/projects/${numericId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Projects"], // بعد از حذف → ری‌لود لیست
    }),
    updateProject: builder.mutation({
      query: ({ numericId, ...patch }) => ({
        url: `/projects/${numericId}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (r, e, { numericId }) => [
        { type: "Projects", id: numericId },
        { type: "Projects", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetProjectsQuery,
  useGetProjectByIdQuery,
  useAddProjectMutation,
  useDeleteProjectMutation,
  useUpdateProjectMutation,
} = projectsApi;
