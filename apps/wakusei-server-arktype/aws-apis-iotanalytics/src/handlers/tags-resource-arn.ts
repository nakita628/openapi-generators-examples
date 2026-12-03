import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceResponseSchema,
  TagResourceResponseSchema,
  TagSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags#resourceArn',
    description: 'Lists the tags (metadata) that you have assigned to the resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags#resourceArn',
    description:
      'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      tags: type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The new or modified tags for the resource.'),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
