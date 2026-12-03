import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceResultSchema,
  TagKeySchema,
  TagResourceResultSchema,
  TagValueSchema,
  UntagResourceResultSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: " The ListTagsForResource API allows you to return a resource's tags. ",
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description:
      ' The TagResource API allows you to add tags to an ARN-able resource. Resource includes workbook, table, screen and screen-automation. ',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      tags: type({ '[string]': TagValueSchema }).describe(
        'A string to string map representing tags',
      ),
    }),
  )
  .output(TagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description:
      ' The UntagResource API allows you to removes tags from an ARN-able resource. Resource includes workbook, table, screen and screen-automation. ',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string')
        .and(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      tagKeys: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('unknown[] <= 100')),
        )
        .describe('A list of tag keys'),
    }),
  )
  .output(UntagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
