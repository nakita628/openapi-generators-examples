import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionDetachInstancesRouter = t.router({
  getActionDetachInstances: t.procedure
    .input(
      v.object({
        InstanceIds: v.optional(v.array(XmlStringMaxLen19Schema)),
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ShouldDecrementDesiredCapacity: v.boolean(),
        Action: v.literal('DetachInstances'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachInstances: t.procedure
    .input(v.object({ Action: v.literal('DetachInstances'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
