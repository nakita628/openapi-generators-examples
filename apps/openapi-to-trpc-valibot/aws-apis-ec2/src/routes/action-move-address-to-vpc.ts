import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionMoveAddressToVpcRouter = t.router({
  getActionMoveAddressToVpc: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PublicIp: v.string(),
        Action: v.literal('MoveAddressToVpc'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionMoveAddressToVpc: t.procedure
    .input(v.object({ Action: v.literal('MoveAddressToVpc'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
