import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeletePolicyRouter = t.router({
  getActionDeletePolicy: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
        Action: v.literal('DeletePolicy'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePolicy: t.procedure
    .input(v.object({ Action: v.literal('DeletePolicy'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
