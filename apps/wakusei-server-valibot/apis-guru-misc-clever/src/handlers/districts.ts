import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DistrictAdminsResponseSchema,
  DistrictResponseSchema,
  DistrictStatusResponsesSchema,
  DistrictsResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

export const getDistricts = os
  .route({
    method: 'GET',
    path: '/districts',
    tags: ['Districts'],
    description:
      'Returns a list of districts. In practice this will only return the one district associated with the bearer token',
    successDescription: 'OK Response',
  })
  .output(DistrictsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictsId = os
  .route({
    method: 'GET',
    path: '/districts/{id}',
    tags: ['Districts'],
    description: 'Returns a specific district',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string(), include: v.optional(v.string()) }))
  .output(DistrictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictsIdAdmins = os
  .route({
    method: 'GET',
    path: '/districts/{id}/admins',
    tags: ['Districts'],
    description: 'Returns the admins for a district',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(DistrictAdminsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictsIdSchools = os
  .route({
    method: 'GET',
    path: '/districts/{id}/schools',
    tags: ['Districts'],
    description: 'Returns the schools for a district',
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
  .output(SchoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictsIdSections = os
  .route({
    method: 'GET',
    path: '/districts/{id}/sections',
    tags: ['Districts'],
    description: 'Returns the sections for a district',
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

export const getDistrictsIdStatus = os
  .route({
    method: 'GET',
    path: '/districts/{id}/status',
    tags: ['Districts'],
    description: 'Returns the status of the district',
    successDescription: 'OK Response',
  })
  .input(v.object({ id: v.string() }))
  .output(DistrictStatusResponsesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictsIdStudents = os
  .route({
    method: 'GET',
    path: '/districts/{id}/students',
    tags: ['Districts'],
    description: 'Returns the students for a district',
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

export const getDistrictsIdTeachers = os
  .route({
    method: 'GET',
    path: '/districts/{id}/teachers',
    tags: ['Districts'],
    description: 'Returns the teachers for a district',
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
