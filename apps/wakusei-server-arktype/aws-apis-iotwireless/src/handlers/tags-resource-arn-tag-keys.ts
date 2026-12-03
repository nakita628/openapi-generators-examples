import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags#resourceArn&tagKeys',
    description: 'Removes one or more tags from a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200')),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
