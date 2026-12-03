import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyInstanceEventStartTimeRouter = t.router({
  getActionModifyInstanceEventStartTime: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InstanceId: z.string(),
        InstanceEventId: z.string(),
        NotBefore: z.iso.datetime({ offset: true }),
        Action: z.literal('ModifyInstanceEventStartTime'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceEventStartTime: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyInstanceEventStartTime'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
