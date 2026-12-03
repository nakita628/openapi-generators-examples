import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionTerminateInstancesRouter = t.router({
  getActionTerminateInstances: t.procedure
    .input(
      z.object({
        InstanceId: z.array(z.intersection(InstanceIdSchema, z.any())),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('TerminateInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTerminateInstances: t.procedure
    .input(z.object({ Action: z.literal('TerminateInstances'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
