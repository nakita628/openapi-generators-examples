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
    path: '/tags/{ResourceArn}',
    description: 'Retrieves a list of tags for the specified resource.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(z.object({ ResourceArn: z.string().min(20).max(2048) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{ResourceArn}',
    description:
      'Adds or overwrites one or more tags for the specified resource, such as a fleet. Each tag consists of a key and an optional value. If a resource already has a tag with the same key, this operation updates its value.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string().min(20).max(2048),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The tags to add to the resource. A tag is a key-value pair.' }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{ResourceArn}#tagKeys',
    description: 'Removes one or more tags from the specified resource.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string().min(20).max(2048),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema).min(1).max(50),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
