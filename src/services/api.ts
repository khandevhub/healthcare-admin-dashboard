import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { User } from '../types/user'

interface Appointment {
  id: number
  title: string
  body: string
}

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com/',
  }),
  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => 'users',
    }),
    getAppointments: builder.query<Appointment[], void>({
      query: () => 'posts',
    }),
  }),
})

export const {
  useGetUsersQuery,
  useGetAppointmentsQuery,
} = api

