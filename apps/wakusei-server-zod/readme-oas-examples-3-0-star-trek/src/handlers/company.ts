import { os } from '@orpc/server'
import * as z from 'zod'
import { CompanyBaseResponseSchema, CompanyFullResponseSchema } from '../components'

export const getCompany = os
  .route({
    method: 'GET',
    path: '/company',
    tags: ['Company'],
    description: 'Retrival of a single company',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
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
  .output(CompanyBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
