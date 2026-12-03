import { os } from '@orpc/server'
import * as v from 'valibot'
import { S3BucketSchema, S3KeySchema, UpdateWorldTemplateResponseSchema } from '../components'

export const postUpdateWorldTemplate = os
  .route({
    method: 'POST',
    path: '/updateWorldTemplate',
    description: 'Updates a world template.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      template: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world template to update.'),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description('The name of the template.'),
        ),
      ),
      templateBody: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\S\s]+/), v.minCodePoints(1), v.maxCodePoints(262144)),
          v.description('The world template body.'),
        ),
      ),
      templateLocation: v.optional(
        v.pipe(
          v.partial(
            v.object({
              s3Bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
              ]),
              s3Key: v.intersect([
                S3KeySchema,
                v.pipe(
                  v.any(),
                  v.description('The list of S3 keys identifying the data source files.'),
                ),
              ]),
            }),
          ),
          v.description('Information about a template location.'),
        ),
      ),
    }),
  )
  .output(UpdateWorldTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
