import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VpcFlowLogIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteFlowLogsRouter = t.router({
  getActionDeleteFlowLogs: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        FlowLogId: z.array(z.intersection(VpcFlowLogIdSchema, z.any())),
        Action: z.literal('DeleteFlowLogs'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFlowLogs: t.procedure
    .input(z.object({ Action: z.literal('DeleteFlowLogs'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
