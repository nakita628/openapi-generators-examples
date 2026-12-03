import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      starting_after: v.optional(v.string()),
      ending_before: v.optional(v.string()),
      where: v.optional(v.string()),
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
  .input(v.object({ id: v.string(), include: v.optional(v.string()) }))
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
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      starting_after: v.optional(v.string()),
      ending_before: v.optional(v.string()),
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
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      starting_after: v.optional(v.string()),
      ending_before: v.optional(v.string()),
    }),
  )
  .output(TeachersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
