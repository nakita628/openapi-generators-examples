import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterTargetsRouter = t.router({
  getActionRegisterTargets: t.procedure
    .input(
      z.object({
        TargetGroupArn: z.string(),
        Targets: z.array(TargetDescriptionSchema),
        Action: z.literal('RegisterTargets'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterTargets: t.procedure
    .input(z.object({ Action: z.literal('RegisterTargets'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
