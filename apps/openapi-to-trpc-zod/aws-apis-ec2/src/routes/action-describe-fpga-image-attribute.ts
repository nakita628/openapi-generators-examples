import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeFpgaImageAttributeRouter = t.router({
  getActionDescribeFpgaImageAttribute: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        FpgaImageId: z.string(),
        Attribute: z.enum(['description', 'name', 'loadPermission', 'productCodes']),
        Action: z.literal('DescribeFpgaImageAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFpgaImageAttribute: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeFpgaImageAttribute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
