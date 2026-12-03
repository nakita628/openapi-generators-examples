import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description:
      'Gets a list of tags associated with the specified resource. Only bots, bot aliases, and bot channels can have tags associated with them.',
    successDescription: 'Success',
  })
  .input(z.object({ resourceArn: z.string().min(1).max(1011) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description:
      'Adds the specified tags to the specified resource. If a tag key already exists, the existing value is replaced with the new value.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string().min(1).max(1011),
      tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
        }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description: 'Removes tags from a bot, bot alias or bot channel.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string().min(1).max(1011),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema).min(0).max(200),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
