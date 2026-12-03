import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string(), include: z.string().exactOptional() }))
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
  .input(z.object({ id: z.string() }))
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
      where: z.string().exactOptional(),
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
      where: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
      where: z.string().exactOptional(),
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
      where: z.string().exactOptional(),
    }),
  )
  .output(TeachersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
