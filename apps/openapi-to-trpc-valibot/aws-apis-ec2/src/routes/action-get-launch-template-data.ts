import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetLaunchTemplateDataRouter = t.router({
  getActionGetLaunchTemplateData: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceId: v.string(),
        Action: v.literal('GetLaunchTemplateData'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetLaunchTemplateData: t.procedure
    .input(
      v.object({ Action: v.literal('GetLaunchTemplateData'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
