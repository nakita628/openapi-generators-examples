import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateTrunkInterfaceRouter = t.router({
  getActionAssociateTrunkInterface: t.procedure
    .input(
      z.object({
        BranchInterfaceId: z.string(),
        TrunkInterfaceId: z.string(),
        VlanId: z.int().exactOptional(),
        GreKey: z.int().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AssociateTrunkInterface'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTrunkInterface: t.procedure
    .input(
      z.object({ Action: z.literal('AssociateTrunkInterface'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
