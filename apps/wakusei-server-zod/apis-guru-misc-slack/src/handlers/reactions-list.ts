import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsPagingSchema, ObjsResponseMetadataSchema } from '../components'

export const getReactionsList = os
  .route({
    method: 'GET',
    path: '/reactions.list',
    tags: ['reactions'],
    description: 'Lists reactions made by a user.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string(),
      user: z.string().exactOptional(),
      full: z.stringbool().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
        response_metadata: ObjsResponseMetadataSchema.exactOptional(),
      })
      .meta({ description: 'Schema for successful response from reactions.list method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
