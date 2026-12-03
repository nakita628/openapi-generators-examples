import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

export const getSchools = os
  .route({
    method: 'GET',
    path: '/schools',
    tags: ['Schools'],
    description: 'Returns a list of schools',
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
  .output(SchoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsId = os
  .route({
    method: 'GET',
    path: '/schools/{id}',
    tags: ['Schools'],
    description: 'Returns a specific school',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(SchoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsIdDistrict = os
  .route({
    method: 'GET',
    path: '/schools/{id}/district',
    tags: ['Schools'],
    description: 'Returns the district for a school',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(DistrictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsIdSections = os
  .route({
    method: 'GET',
    path: '/schools/{id}/sections',
    tags: ['Schools'],
    description: 'Returns the sections for a school',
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
      where: v.optional(v.string()),
    }),
  )
  .output(SectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsIdStudents = os
  .route({
    method: 'GET',
    path: '/schools/{id}/students',
    tags: ['Schools'],
    description: 'Returns the students for a school',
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
      where: v.optional(v.string()),
    }),
  )
  .output(StudentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsIdTeachers = os
  .route({
    method: 'GET',
    path: '/schools/{id}/teachers',
    tags: ['Schools'],
    description: 'Returns the teachers for a school',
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
      where: v.optional(v.string()),
    }),
  )
  .output(TeachersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
