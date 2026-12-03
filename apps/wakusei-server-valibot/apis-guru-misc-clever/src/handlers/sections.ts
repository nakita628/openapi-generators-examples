import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SectionResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
} from '../components'

export const getSections = os
  .route({
    method: 'GET',
    path: '/sections',
    tags: ['Sections'],
    description: 'Returns a list of sections',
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
  .output(SectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsId = os
  .route({
    method: 'GET',
    path: '/sections/{id}',
    tags: ['Sections'],
    description: 'Returns a specific section',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(SectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsIdDistrict = os
  .route({
    method: 'GET',
    path: '/sections/{id}/district',
    tags: ['Sections'],
    description: 'Returns the district for a section',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(DistrictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsIdSchool = os
  .route({
    method: 'GET',
    path: '/sections/{id}/school',
    tags: ['Sections'],
    description: 'Returns the school for a section',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(SchoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsIdStudents = os
  .route({
    method: 'GET',
    path: '/sections/{id}/students',
    tags: ['Sections'],
    description: 'Returns the students for a section',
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

export const getSectionsIdTeacher = os
  .route({
    method: 'GET',
    path: '/sections/{id}/teacher',
    tags: ['Sections'],
    description: 'Returns the primary teacher for a section',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(TeacherResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsIdTeachers = os
  .route({
    method: 'GET',
    path: '/sections/{id}/teachers',
    tags: ['Sections'],
    description: 'Returns the teachers for a section',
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
