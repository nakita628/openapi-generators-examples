import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{ResourceArn}',
    description: 'This operation lists the tags on the resource.',
    successDescription: 'Success',
  })
  .input(type({ ResourceArn: type('string') }))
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
    type({
      ResourceArn: type('string'),
      tags: type({ '[string]': StringSchema }).describe(
        'A label that consists of a customer-defined key and an optional value.',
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
    type({
      ResourceArn: type('string'),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
