import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterTargetsRouter = t.router({
  getActionRegisterTargets: t.procedure
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Targets: v.array(TargetDescriptionSchema),
        Action: v.literal('RegisterTargets'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterTargets: t.procedure
    .input(v.object({ Action: v.literal('RegisterTargets'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
