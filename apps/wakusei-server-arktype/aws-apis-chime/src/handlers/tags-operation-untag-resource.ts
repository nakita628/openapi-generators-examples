import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagKeySchema } from '../components'

export const postTagsOperationUntagResource = os
  .route({
    method: 'POST',
    path: '/tags#operation=untag-resource',
    description: 'Untags the specified tags from the specified Amazon Chime SDK meeting resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      operation: type("'untag-resource'"),
      ResourceARN: type('string')
        .and(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The resource ARN.'),
      TagKeys: type(type(TagKeySchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('The tag keys.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
