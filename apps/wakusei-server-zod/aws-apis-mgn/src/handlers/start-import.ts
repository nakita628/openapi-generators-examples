import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      clientToken: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'Start import request client token.' })
        .exactOptional(),
      s3BucketSource: z
        .object({
          s3Bucket: z
            .intersection(
              S3BucketNameSchema,
              z.any().meta({ description: 'S3 bucket source s3 bucket.' }),
            )
            .exactOptional(),
          s3BucketOwner: z
            .intersection(
              AccountIDSchema,
              z.any().meta({ description: 'S3 bucket source s3 bucket owner.' }),
            )
            .exactOptional(),
          s3Key: z
            .intersection(S3KeySchema, z.any().meta({ description: 'S3 bucket source s3 key.' }))
            .exactOptional(),
        })
        .meta({ description: 'S3 bucket source.' }),
    }),
  )
  .output(StartImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
