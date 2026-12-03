import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

export const postTagsOperationTagResource = os
  .route({
    method: 'POST',
    path: '/tags#operation=tag-resource',
    description: 'Applies the specified tags to the specified Amazon Chime SDK meeting resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      operation: type("'tag-resource'"),
      ResourceARN: type('string')
        .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The resource ARN.'),
      Tags: type(type(TagSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The tag key-value pairs.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
