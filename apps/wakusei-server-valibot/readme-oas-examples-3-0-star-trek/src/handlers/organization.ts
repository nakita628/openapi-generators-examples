import { os } from '@orpc/server'
import * as v from 'valibot'
import { OrganizationBaseResponseSchema, OrganizationFullResponseSchema } from '../components'

export const getOrganization = os
  .route({
    method: 'GET',
    path: '/organization',
    tags: ['Organization'],
    description: 'Retrival of a single organization',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(OrganizationFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationSearch = os
  .route({
    method: 'GET',
    path: '/organization/search',
    tags: ['Organization'],
    description: 'Pagination over organizations',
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
  .output(OrganizationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationSearch = os
  .route({
    method: 'POST',
    path: '/organization/search',
    tags: ['Organization'],
    description: 'Searching organizations',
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
  .output(OrganizationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
