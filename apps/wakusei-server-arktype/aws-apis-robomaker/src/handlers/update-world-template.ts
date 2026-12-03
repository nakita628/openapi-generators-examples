import { os } from '@orpc/server'
import { type } from 'arktype'
import { S3BucketSchema, S3KeySchema, UpdateWorldTemplateResponseSchema } from '../components'

export const postUpdateWorldTemplate = os
  .route({
    method: 'POST',
    path: '/updateWorldTemplate',
    description: 'Updates a world template.',
    successDescription: 'Success',
  })
  .input(
    type({
      template: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (arn) of the world template to update.'),
      'name?': type('string')
        .and(/.*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the template.'),
      'templateBody?': type('string')
        .and(/[\S\s]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
        )
        .describe('The world template body.'),
      'templateLocation?': type({
        's3Bucket?': type(S3BucketSchema).and(
          type('unknown').describe('The Amazon S3 bucket name.'),
        ),
        's3Key?': type(S3KeySchema).and(
          type('unknown').describe('The list of S3 keys identifying the data source files.'),
        ),
      }).describe('Information about a template location.'),
    }),
  )
  .output(UpdateWorldTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
