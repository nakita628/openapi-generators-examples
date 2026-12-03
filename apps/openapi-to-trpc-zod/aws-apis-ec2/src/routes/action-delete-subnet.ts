import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteSubnetRouter = t.router({
  getActionDeleteSubnet: t.procedure
    .input(
      z.object({
        SubnetId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteSubnet'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSubnet: t.procedure
    .input(z.object({ Action: z.literal('DeleteSubnet'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
