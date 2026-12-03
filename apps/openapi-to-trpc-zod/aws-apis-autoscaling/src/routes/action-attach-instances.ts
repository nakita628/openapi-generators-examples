import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionAttachInstancesRouter = t.router({
  getActionAttachInstances: t.procedure
    .input(
      z.object({
        InstanceIds: z.array(XmlStringMaxLen19Schema).exactOptional(),
        AutoScalingGroupName: z.string().min(1).max(255),
        Action: z.literal('AttachInstances'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachInstances: t.procedure
    .input(z.object({ Action: z.literal('AttachInstances'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
