import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateAddressRouter = t.router({
  getActionDisassociateAddress: t.procedure
    .input(
      z.object({
        AssociationId: z.string().exactOptional(),
        PublicIp: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisassociateAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateAddress: t.procedure
    .input(z.object({ Action: z.literal('DisassociateAddress'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
