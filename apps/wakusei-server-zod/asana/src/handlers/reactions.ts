import { os } from '@orpc/server'
import * as z from 'zod'
import { NextPageSchema, ReactionCompactSchema } from '../components'

export const getReactions = os
  .route({
    method: 'GET',
    path: '/reactions',
    tags: ['Reactions'],
    summary: 'Get reactions with an emoji base on an object.',
    description: 'Returns the reactions with a specified emoji base character on the object.',
    successDescription: "Successfully retrieved the specified object's reactions.",
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      target: z.string(),
      emoji_base: z.string(),
    }),
  )
  .output(
    z.object({
      data: z.array(ReactionCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
