// app/services/authApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
    credentials: "include", // خیلی مهم: کوکی‌های httpOnly همراه درخواست‌ها
  }),
  tagTypes: ["Session"],
  endpoints: (builder) => ({
    getSession: builder.query({
      query: () => "/session",               // GET → { loggedIn: boolean, username? }
      providesTags: ["Session"],
    }),
    login: builder.mutation({
      query: ({ username, password }) => ({
        url: "/login",
        method: "POST",
        body: { username, password },
      }),
      // بعد از لاگین، وضعیت سشن رو بازخوانی کن
      invalidatesTags: ["Session"],
    }),
    logout: builder.mutation({
      query: () => ({
        url: "/logout",
        method: "POST",
      }),
      invalidatesTags: ["Session"],
    }),
  }),
});

export const {
  useGetSessionQuery,
  useLoginMutation,
  useLogoutMutation,
} = authApi;
