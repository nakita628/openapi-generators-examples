import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SchoolAdminResponseSchema,
  SchoolAdminsResponseSchema,
  SchoolsResponseSchema,
} from '../components'

export const getSchoolAdmins = os
  .route({
    method: 'GET',
    path: '/school_admins',
    tags: ['School Admins'],
    description: 'Returns a list of school admins',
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
  .output(SchoolAdminsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolAdminsId = os
  .route({
    method: 'GET',
    path: '/school_admins/{id}',
    tags: ['School Admins'],
    description: 'Returns a specific school admin',
    successDescription: 'OK Response',
  })
  .input(z.object({ id: z.string(), include: z.string().exactOptional() }))
  .output(SchoolAdminResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolAdminsIdSchools = os
  .route({
    method: 'GET',
    path: '/school_admins/{id}/schools',
    tags: ['School Admins'],
    description: 'Returns the schools for a school admin',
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
  .output(SchoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
