import { os } from '@orpc/server'
import * as v from 'valibot'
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
    description: 'Returns a list of tags associated with a resource.',
    successDescription: 'Success',
  })
  .input(v.object({ ResourceArn: v.pipe(v.string(), v.regex(/^arn:aws:securityhub:.*/)) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{ResourceArn}',
    description: 'Adds one or more tags to a resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.pipe(v.string(), v.regex(/^arn:aws:securityhub:.*/)),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The tags to add to the resource. You can add up to 50 tags at a time. The tag keys can be no longer than 128 characters. The tag values can be no longer than 256 characters.',
        ),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{ResourceArn}#tagKeys',
    description: 'Removes one or more tags from a resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.pipe(v.string(), v.regex(/^arn:aws:securityhub:.*/)),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
        v.minLength(1),
        v.maxLength(50),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
