import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{ResourceArn}',
    description: 'This operation lists the tags on the resource.',
    successDescription: 'Success',
  })
  .input(v.object({ ResourceArn: v.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{ResourceArn}',
    description: 'This operation tags a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.string(),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description('A label that consists of a customer-defined key and an optional value.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{ResourceArn}#tagKeys',
    description: 'This operation removes one or more tags from a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.string(),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
