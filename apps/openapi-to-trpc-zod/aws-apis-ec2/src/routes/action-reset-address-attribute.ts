import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionResetAddressAttributeRouter = t.router({
  getActionResetAddressAttribute: t.procedure
    .input(
      z.object({
        AllocationId: z.string(),
        Attribute: z.literal('domain-name'),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ResetAddressAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetAddressAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('ResetAddressAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
