import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VpcFlowLogIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteFlowLogsRouter = t.router({
  getActionDeleteFlowLogs: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        FlowLogId: v.array(v.intersect([VpcFlowLogIdSchema, v.any()])),
        Action: v.literal('DeleteFlowLogs'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFlowLogs: t.procedure
    .input(v.object({ Action: v.literal('DeleteFlowLogs'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
