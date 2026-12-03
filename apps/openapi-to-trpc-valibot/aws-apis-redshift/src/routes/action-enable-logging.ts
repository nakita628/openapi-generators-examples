import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableLoggingRouter = t.router({
  getActionEnableLogging: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        BucketName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        S3KeyPrefix: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        LogDestinationType: v.optional(v.picklist(['s3', 'cloudwatch'])),
        LogExports: v.optional(v.array(StringSchema)),
        Action: v.literal('EnableLogging'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableLogging: t.procedure
    .input(v.object({ Action: v.literal('EnableLogging'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
