import { os } from '@orpc/server'
import * as v from 'valibot'
import { CompanyBaseResponseSchema, CompanyFullResponseSchema } from '../components'

export const getCompany = os
  .route({
    method: 'GET',
    path: '/company',
    tags: ['Company'],
    description: 'Retrival of a single company',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(CompanyFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanySearch = os
  .route({
    method: 'GET',
    path: '/company/search',
    tags: ['Company'],
    description: 'Pagination over companies',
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
  .output(CompanyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanySearch = os
  .route({
    method: 'POST',
    path: '/company/search',
    tags: ['Company'],
    description: 'Searching companies',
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
      sort: v.optional(v.string()),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(CompanyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
