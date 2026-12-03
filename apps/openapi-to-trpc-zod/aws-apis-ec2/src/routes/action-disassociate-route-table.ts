import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateRouteTableRouter = t.router({
  getActionDisassociateRouteTable: t.procedure
    .input(
      z.object({
        AssociationId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisassociateRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateRouteTable: t.procedure
    .input(
      z.object({ Action: z.literal('DisassociateRouteTable'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
