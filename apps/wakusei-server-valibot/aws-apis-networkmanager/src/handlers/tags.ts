import { os } from '@orpc/server'
import * as v from 'valibot'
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
    description: 'Lists the tags for a specified resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/[\s\S]*/),
        v.minCodePoints(0),
        v.maxCodePoints(1500),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description: 'Tags a specified resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/[\s\S]*/),
        v.minCodePoints(0),
        v.maxCodePoints(1500),
      ),
      Tags: v.pipe(
        v.array(TagSchema),
        v.description('The tags to apply to the specified resource.'),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description: 'Removes tags from a specified resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/[\s\S]*/),
        v.minCodePoints(0),
        v.maxCodePoints(1500),
      ),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
