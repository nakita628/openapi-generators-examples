import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: 'Lists the tags for the specified resource.',
    successDescription: 'Success',
  })
  .input(z.object({ resourceArn: z.string().regex(/[\S]+/).min(20).max(2048) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description: 'Applies the specified tags to the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string().regex(/[\S]+/).min(20).max(2048),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The tags for the resource.' }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArn = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}',
    description: 'Removes the specified tags from the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string().regex(/[\S]+/).min(20).max(2048),
      tagKeys: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema),
        )
        .exactOptional(),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
