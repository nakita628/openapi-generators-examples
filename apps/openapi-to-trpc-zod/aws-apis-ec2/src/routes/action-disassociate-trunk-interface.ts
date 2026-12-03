import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateTrunkInterfaceRouter = t.router({
  getActionDisassociateTrunkInterface: t.procedure
    .input(
      z.object({
        AssociationId: z.string(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisassociateTrunkInterface'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateTrunkInterface: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateTrunkInterface'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
