import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceEventWindowTimeRangeRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceEventWindowRouter = t.router({
  getActionModifyInstanceEventWindow: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Name: z.string().exactOptional(),
        InstanceEventWindowId: z.string(),
        TimeRange: z.array(InstanceEventWindowTimeRangeRequestSchema).exactOptional(),
        CronExpression: z.string().exactOptional(),
        Action: z.literal('ModifyInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceEventWindow: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
