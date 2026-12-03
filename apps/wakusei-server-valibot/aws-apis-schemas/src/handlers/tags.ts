import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resource-arn}',
    description: 'Get tags for resource.',
    successDescription: 'Success',
  })
  .input(v.object({ 'resource-arn': v.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resource-arn}',
    description: 'Add tags to a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'resource-arn': v.string(),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('Key-value pairs associated with a resource.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resource-arn}#tagKeys',
    description: 'Removes tags from a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'resource-arn': v.string(),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
