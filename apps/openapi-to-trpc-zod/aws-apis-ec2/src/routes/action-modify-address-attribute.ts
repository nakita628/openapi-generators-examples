import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyAddressAttributeRouter = t.router({
  getActionModifyAddressAttribute: t.procedure
    .input(
      z.object({
        AllocationId: z.string(),
        DomainName: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyAddressAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAddressAttribute: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyAddressAttribute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
