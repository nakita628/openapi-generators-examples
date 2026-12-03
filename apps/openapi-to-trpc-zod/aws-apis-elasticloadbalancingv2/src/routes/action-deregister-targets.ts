import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterTargetsRouter = t.router({
  getActionDeregisterTargets: t.procedure
    .input(
      z.object({
        TargetGroupArn: z.string(),
        Targets: z.array(TargetDescriptionSchema),
        Action: z.literal('DeregisterTargets'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterTargets: t.procedure
    .input(z.object({ Action: z.literal('DeregisterTargets'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
