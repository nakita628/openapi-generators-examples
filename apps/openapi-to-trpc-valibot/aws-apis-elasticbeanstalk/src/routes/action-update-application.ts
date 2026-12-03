import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUpdateApplicationRouter = t.router({
  getActionUpdateApplication: t.procedure
    .input(
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        Action: v.literal('UpdateApplication'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateApplication: t.procedure
    .input(v.object({ Action: v.literal('UpdateApplication'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
