import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionDetachInstancesRouter = t.router({
  getActionDetachInstances: t.procedure
    .input(
      z.object({
        InstanceIds: z.array(XmlStringMaxLen19Schema).exactOptional(),
        AutoScalingGroupName: z.string().min(1).max(255),
        ShouldDecrementDesiredCapacity: z.boolean(),
        Action: z.literal('DetachInstances'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachInstances: t.procedure
    .input(z.object({ Action: z.literal('DetachInstances'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
