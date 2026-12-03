import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigurationOptionSettingSchema,
  S3BucketSchema,
  S3KeySchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreatePlatformVersionRouter = t.router({
  getActionCreatePlatformVersion: t.procedure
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
        OptionSettings: z.array(ConfigurationOptionSettingSchema).exactOptional(),
        Tags: z.array(TagSchema).exactOptional(),
        Action: z.literal('CreatePlatformVersion'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformVersion: t.procedure
    .input(
      z.object({ Action: z.literal('CreatePlatformVersion'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
