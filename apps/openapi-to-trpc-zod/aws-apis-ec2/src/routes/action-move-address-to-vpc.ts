import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionMoveAddressToVpcRouter = t.router({
  getActionMoveAddressToVpc: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PublicIp: z.string(),
        Action: z.literal('MoveAddressToVpc'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionMoveAddressToVpc: t.procedure
    .input(z.object({ Action: z.literal('MoveAddressToVpc'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
