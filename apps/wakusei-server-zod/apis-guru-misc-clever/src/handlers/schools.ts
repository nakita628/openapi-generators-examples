import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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

export const getSchoolsIdStudents = os
  .route({
    method: 'GET',
    path: '/schools/{id}/students',
    tags: ['Schools'],
    description: 'Returns the students for a school',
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

export const getSchoolsIdTeachers = os
  .route({
    method: 'GET',
    path: '/schools/{id}/teachers',
    tags: ['Schools'],
    description: 'Returns the teachers for a school',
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
