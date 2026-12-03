import { os } from '@orpc/server'
import * as z from 'zod'
import { MaterialBaseResponseSchema, MaterialFullResponseSchema } from '../components'

export const getMaterial = os
  .route({
    method: 'GET',
    path: '/material',
    tags: ['Material'],
    description: 'Retrival of a single material',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
  .output(MaterialFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMaterialSearch = os
  .route({
    method: 'GET',
    path: '/material/search',
    tags: ['Material'],
    description: 'Pagination over materials',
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
  .output(MaterialBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMaterialSearch = os
  .route({
    method: 'POST',
    path: '/material/search',
    tags: ['Material'],
    description: 'Searching materials',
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
  .output(MaterialBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
