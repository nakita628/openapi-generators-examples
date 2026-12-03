import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigurationOptionSettingSchema,
  S3BucketSchema,
  S3KeySchema,
  TagSchema,
} from '../components'

export const getActionCreatePlatformVersion = os
  .route({
    method: 'GET',
    path: '/#Action=CreatePlatformVersion',
    description: 'Create a new version of your custom platform.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PlatformName: z.string(),
      PlatformVersion: z.string(),
      PlatformDefinitionBundle: z
        .object({
          S3Bucket: z
            .intersection(
              S3BucketSchema,
              z.any().meta({ description: 'The Amazon S3 bucket where the data is located.' }),
            )
            .exactOptional(),
          S3Key: z
            .intersection(
              S3KeySchema,
              z.any().meta({ description: 'The Amazon S3 key where the data is located.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The bucket and key of an item stored in Amazon S3.' }),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      OptionSettings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ConfigurationOptionSettingSchema),
        )
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema),
        )
        .exactOptional(),
      Action: z.literal('CreatePlatformVersion'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreatePlatformVersion = os
  .route({
    method: 'POST',
    path: '/#Action=CreatePlatformVersion',
    description: 'Create a new version of your custom platform.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreatePlatformVersion'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
