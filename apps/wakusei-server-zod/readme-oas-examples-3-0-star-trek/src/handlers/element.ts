import { os } from '@orpc/server'
import * as z from 'zod'
import { ElementBaseResponseSchema, ElementFullResponseSchema } from '../components'

export const getElement = os
  .route({
    method: 'GET',
    path: '/element',
    tags: ['Element'],
    description: 'Retrival of a single element',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(ElementFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getElementSearch = os
  .route({
    method: 'GET',
    path: '/element/search',
    tags: ['Element'],
    description: 'Pagination over elements',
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
  .output(ElementBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postElementSearch = os
  .route({
    method: 'POST',
    path: '/element/search',
    tags: ['Element'],
    description: 'Searching elements',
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
  .output(ElementBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
