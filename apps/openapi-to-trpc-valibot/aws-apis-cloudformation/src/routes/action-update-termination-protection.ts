import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUpdateTerminationProtectionRouter = t.router({
  getActionUpdateTerminationProtection: t.procedure
    .input(
      v.object({
        EnableTerminationProtection: v.boolean(),
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        Action: v.literal('UpdateTerminationProtection'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateTerminationProtection: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateTerminationProtection'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
