import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceARN = os
  .route({
    method: 'GET',
    path: '/tags/{resourceARN}',
    description:
      'Gets a list of tags associated with a resource. Only bots, bot aliases, and bot channels can have tags associated with them.',
    successDescription: 'Success',
  })
  .input(z.object({ resourceARN: z.string().min(1).max(1011) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceARN = os
  .route({
    method: 'POST',
    path: '/tags/{resourceARN}',
    description:
      'Adds the specified tags to the specified resource. If a tag key already exists, the existing value is replaced with the new value.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceARN: z.string().min(1).max(1011),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
        }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceARNTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceARN}#tagKeys',
    description: 'Removes tags from a bot, bot alias, or bot channel.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceARN: z.string().min(1).max(1011),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema).min(0).max(200),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
