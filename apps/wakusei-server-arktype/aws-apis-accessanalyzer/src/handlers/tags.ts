import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceResponseSchema,
  StringSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: 'Retrieves a list of tags applied to the specified resource.',
    successDescription: 'Success',
  })
  .input(type({ resourceArn: type('string') }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description: 'Adds a tag to the specified resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string'),
      tags: type({ '[string]': StringSchema }).describe('The tags to add to the resource.'),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description: 'Removes a tag from the specified resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string'),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
