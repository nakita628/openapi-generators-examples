import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string(), include: v.optional(v.string()) }))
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
  .output(SchoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
