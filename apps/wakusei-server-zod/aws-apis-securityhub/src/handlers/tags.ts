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
    description: 'Returns a list of tags associated with a resource.',
    successDescription: 'Success',
  })
  .input(z.object({ ResourceArn: z.string().regex(/^arn:aws:securityhub:.*/) }))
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
    z.object({
      ResourceArn: z.string().regex(/^arn:aws:securityhub:.*/),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'The tags to add to the resource. You can add up to 50 tags at a time. The tag keys can be no longer than 128 characters. The tag values can be no longer than 256 characters.',
        }),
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
    z.object({
      ResourceArn: z.string().regex(/^arn:aws:securityhub:.*/),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema).min(1).max(50),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
