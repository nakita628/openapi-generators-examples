import { os } from '@orpc/server'
import * as v from 'valibot'
import { StaffBaseResponseSchema, StaffFullResponseSchema } from '../components'

export const getStaff = os
  .route({
    method: 'GET',
    path: '/staff',
    tags: ['Staff'],
    description: 'Retrival of a single staff',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(StaffFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStaffSearch = os
  .route({
    method: 'GET',
    path: '/staff/search',
    tags: ['Staff'],
    description: 'Pagination over staff',
  })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(StaffBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStaffSearch = os
  .route({ method: 'POST', path: '/staff/search', tags: ['Staff'], description: 'Searching staff' })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(StaffBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
