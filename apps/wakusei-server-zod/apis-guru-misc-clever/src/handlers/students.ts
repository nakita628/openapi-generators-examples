import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SectionsResponseSchema,
  StudentContactsForStudentResponseSchema,
  StudentResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

export const getStudents = os
  .route({
    method: 'GET',
    path: '/students',
    tags: ['Students'],
    description: 'Returns a list of students',
    successDescription: 'OK Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      starting_after: z.string().exactOptional(),
      ending_before: z.string().exactOptional(),
      where: z.string().exactOptional(),
    }),
  )
  .output(StudentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsId = os
  .route({
    method: 'GET',
    path: '/students/{id}',
    tags: ['Students'],
    description: 'Returns a specific student',
    successDescription: 'OK Response',
  })
  .input(z.object({ id: z.string(), include: z.string().exactOptional() }))
  .output(StudentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdContacts = os
  .route({
    method: 'GET',
    path: '/students/{id}/contacts',
    tags: ['Students'],
    description: 'Returns the contacts for a student',
    successDescription: 'OK Response',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(StudentContactsForStudentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdDistrict = os
  .route({
    method: 'GET',
    path: '/students/{id}/district',
    tags: ['Students'],
    description: 'Returns the district for a student',
    successDescription: 'OK Response',
  })
  .input(z.object({ id: z.string() }))
  .output(DistrictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdSchool = os
  .route({
    method: 'GET',
    path: '/students/{id}/school',
    tags: ['Students'],
    description: 'Returns the primary school for a student',
    successDescription: 'OK Response',
  })
  .input(z.object({ id: z.string() }))
  .output(SchoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdSections = os
  .route({
    method: 'GET',
    path: '/students/{id}/sections',
    tags: ['Students'],
    description: 'Returns the sections for a student',
    successDescription: 'OK Response',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      starting_after: z.string().exactOptional(),
      ending_before: z.string().exactOptional(),
    }),
  )
  .output(SectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdTeachers = os
  .route({
    method: 'GET',
    path: '/students/{id}/teachers',
    tags: ['Students'],
    description: 'Returns the teachers for a student',
    successDescription: 'OK Response',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      starting_after: z.string().exactOptional(),
      ending_before: z.string().exactOptional(),
    }),
  )
  .output(TeachersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
