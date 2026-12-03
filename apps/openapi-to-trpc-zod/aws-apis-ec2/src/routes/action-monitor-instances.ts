import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionMonitorInstancesRouter = t.router({
  getActionMonitorInstances: t.procedure
    .input(
      z.object({
        InstanceId: z.array(z.intersection(InstanceIdSchema, z.any())),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('MonitorInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionMonitorInstances: t.procedure
    .input(z.object({ Action: z.literal('MonitorInstances'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
