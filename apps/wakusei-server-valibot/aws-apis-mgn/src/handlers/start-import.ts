import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountIDSchema,
  S3BucketNameSchema,
  S3KeySchema,
  StartImportResponseSchema,
} from '../components'

export const postStartImport = os
  .route({
    method: 'POST',
    path: '/StartImport',
    description: 'Start import.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('Start import request client token.'),
        ),
      ),
      s3BucketSource: v.pipe(
        v.partial(
          v.object({
            s3Bucket: v.intersect([
              S3BucketNameSchema,
              v.pipe(v.any(), v.description('S3 bucket source s3 bucket.')),
            ]),
            s3BucketOwner: v.intersect([
              AccountIDSchema,
              v.pipe(v.any(), v.description('S3 bucket source s3 bucket owner.')),
            ]),
            s3Key: v.intersect([
              S3KeySchema,
              v.pipe(v.any(), v.description('S3 bucket source s3 key.')),
            ]),
          }),
        ),
        v.description('S3 bucket source.'),
      ),
    }),
  )
  .output(StartImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
