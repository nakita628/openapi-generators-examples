import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionStopInstancesRouter = t.router({
  getActionStopInstances: t.procedure
    .input(
      z.object({
        InstanceId: z.array(z.intersection(InstanceIdSchema, z.any())),
        Hibernate: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Force: z.boolean().exactOptional(),
        Action: z.literal('StopInstances'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopInstances: t.procedure
    .input(z.object({ Action: z.literal('StopInstances'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
