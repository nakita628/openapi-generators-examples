import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DistrictResponseSchema,
  GradeLevelsResponseSchema,
  SchoolResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
} from '../components'

export const getTeachers = os
  .route({
    method: 'GET',
    path: '/teachers',
    tags: ['Teachers'],
    description: 'Returns a list of teachers',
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
  .output(TeachersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeachersId = os
  .route({
    method: 'GET',
    path: '/teachers/{id}',
    tags: ['Teachers'],
    description: 'Returns a specific teacher',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string(), include: v.optional(v.string()) }))
  .output(TeacherResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeachersIdDistrict = os
  .route({
    method: 'GET',
    path: '/teachers/{id}/district',
    tags: ['Teachers'],
    description: 'Returns the district for a teacher',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(DistrictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeachersIdGradeLevels = os
  .route({
    method: 'GET',
    path: '/teachers/{id}/grade_levels',
    tags: ['Teachers'],
    description: 'Returns the grade levels for sections a teacher teaches',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(GradeLevelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeachersIdSchool = os
  .route({
    method: 'GET',
    path: '/teachers/{id}/school',
    tags: ['Teachers'],
    description: 'Retrieves school info for a teacher.',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(SchoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeachersIdSections = os
  .route({
    method: 'GET',
    path: '/teachers/{id}/sections',
    tags: ['Teachers'],
    description: 'Returns the sections for a teacher',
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

export const getTeachersIdStudents = os
  .route({
    method: 'GET',
    path: '/teachers/{id}/students',
    tags: ['Teachers'],
    description: 'Returns the students for a teacher',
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
  .output(StudentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
