import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        PlatformName: v.string(),
        PlatformVersion: v.string(),
        PlatformDefinitionBundle: v.pipe(
          v.partial(
            v.object({
              S3Bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('The Amazon S3 bucket where the data is located.')),
              ]),
              S3Key: v.intersect([
                S3KeySchema,
                v.pipe(v.any(), v.description('The Amazon S3 key where the data is located.')),
              ]),
            }),
          ),
          v.description('The bucket and key of an item stored in Amazon S3.'),
        ),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        OptionSettings: v.optional(v.array(ConfigurationOptionSettingSchema)),
        Tags: v.optional(v.array(TagSchema)),
        Action: v.literal('CreatePlatformVersion'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformVersion: t.procedure
    .input(
      v.object({ Action: v.literal('CreatePlatformVersion'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
