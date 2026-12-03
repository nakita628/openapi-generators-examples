import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resource-arn}',
    description: 'Returns a list of the tags assigned to the specified resource.',
    successDescription: 'Success',
  })
  .input(type({ 'resource-arn': type('string') }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resource-arn}',
    description: 'Adds tags to the specified resource. You can specify one or more tags to add.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      'resource-arn': type('string'),
      tags: type({ '[string]': StringSchema }).describe(
        'A collection of tags associated with a resource',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resource-arn}#tagKeys',
    description:
      'Removes tags from the specified resource. You can specify one or more tags to remove.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      'resource-arn': type('string'),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
