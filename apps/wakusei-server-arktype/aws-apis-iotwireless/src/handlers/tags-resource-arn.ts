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
    description: 'Lists the tags (metadata) you have assigned to the resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags#resourceArn',
    description: 'Adds a tag to a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters')),
      Tags: type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
