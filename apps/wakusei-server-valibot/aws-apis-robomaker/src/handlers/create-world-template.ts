import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateWorldTemplateResponseSchema,
  S3BucketSchema,
  S3KeySchema,
  TagValueSchema,
} from '../components'

export const postCreateWorldTemplate = os
  .route({
    method: 'POST',
    path: '/createWorldTemplate',
    description: 'Creates a world template.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description('The name of the world template.'),
        ),
        templateBody: v.pipe(
          v.pipe(v.string(), v.regex(/[\S\s]+/), v.minCodePoints(1), v.maxCodePoints(262144)),
          v.description('The world template body.'),
        ),
        templateLocation: v.pipe(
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
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A map that contains tag keys and tag values that are attached to the world template.',
          ),
        ),
      }),
    ),
  )
  .output(CreateWorldTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
