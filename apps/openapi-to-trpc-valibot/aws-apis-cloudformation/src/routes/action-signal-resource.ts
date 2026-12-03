import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSignalResourceRouter = t.router({
  getActionSignalResource: t.procedure
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        LogicalResourceId: v.string(),
        UniqueId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Status: v.picklist(['SUCCESS', 'FAILURE']),
        Action: v.literal('SignalResource'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSignalResource: t.procedure
    .input(v.object({ Action: v.literal('SignalResource'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
