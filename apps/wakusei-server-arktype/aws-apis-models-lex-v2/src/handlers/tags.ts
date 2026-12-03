import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceARN = os
  .route({
    method: 'GET',
    path: '/tags/{resourceARN}',
    description:
      'Gets a list of tags associated with a resource. Only bots, bot aliases, and bot channels can have tags associated with them.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceARN = os
  .route({
    method: 'POST',
    path: '/tags/{resourceARN}',
    description:
      'Adds the specified tags to the specified resource. If a tag key already exists, the existing value is replaced with the new value.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      tags: type({ '[string]': TagValueSchema }).describe(
        'A list of tag keys to add to the resource. If a tag key already exists, the existing value is replaced with the new value.',
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceARNTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceARN}#tagKeys',
    description: 'Removes tags from a bot, bot alias, or bot channel.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceARN: type('string')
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
