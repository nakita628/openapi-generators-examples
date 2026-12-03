import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsPagingSchema } from '../components'

export const getStarsList = os
  .route({
    method: 'GET',
    path: '/stars.list',
    tags: ['stars'],
    description: 'Lists stars for a user.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        items: z.array(z.any()),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema.exactOptional(),
      })
      .meta({ description: 'Schema for successful response from stars.list method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
