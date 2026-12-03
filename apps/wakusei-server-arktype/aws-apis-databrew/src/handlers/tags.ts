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
    path: '/tags/{ResourceArn}',
    description: 'Lists all the tags for a DataBrew resource. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{ResourceArn}',
    description:
      'Adds metadata tags to a DataBrew resource, such as a dataset, project, recipe, job, or schedule.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      Tags: type({ '[string]': TagValueSchema }).describe(
        'One or more tags to be assigned to the resource.',
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{ResourceArn}#tagKeys',
    description: 'Removes metadata tags from a DataBrew resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200')),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
