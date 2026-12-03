import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionSuspendProcessesRouter = t.router({
  getActionSuspendProcesses: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        ScalingProcesses: z.array(XmlStringMaxLen255Schema).exactOptional(),
        Action: z.literal('SuspendProcesses'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSuspendProcesses: t.procedure
    .input(z.object({ Action: z.literal('SuspendProcesses'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
