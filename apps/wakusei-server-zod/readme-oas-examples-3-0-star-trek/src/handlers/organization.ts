import { os } from '@orpc/server'
import * as z from 'zod'
import { OrganizationBaseResponseSchema, OrganizationFullResponseSchema } from '../components'

export const getOrganization = os
  .route({
    method: 'GET',
    path: '/organization',
    tags: ['Organization'],
    description: 'Retrival of a single organization',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      apiKey: z.string().exactOptional(),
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(OrganizationBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
