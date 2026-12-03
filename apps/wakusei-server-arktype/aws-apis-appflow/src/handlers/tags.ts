import { os } from '@orpc/server'
import { type } from 'arktype'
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
    path: '/tags/{resourceArn}',
    description: ' Retrieves the tags that are associated with a specified flow. ',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/arn:aws:.*:.*:[0-9]+:.*/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description: ' Applies a tag to the specified flow. ',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/arn:aws:.*:.*:[0-9]+:.*/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      tags: type({ '[string]': TagValueSchema }).describe(
        ' The tags used to organize, track, or control access for your flow. ',
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description: ' Removes a tag from the specified flow. ',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/arn:aws:.*:.*:[0-9]+:.*/)
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
