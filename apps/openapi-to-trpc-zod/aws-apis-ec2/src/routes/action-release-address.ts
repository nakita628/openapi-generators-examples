import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionReleaseAddressRouter = t.router({
  getActionReleaseAddress: t.procedure
    .input(
      z.object({
        AllocationId: z.string().exactOptional(),
        PublicIp: z.string().exactOptional(),
        NetworkBorderGroup: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ReleaseAddress'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReleaseAddress: t.procedure
    .input(z.object({ Action: z.literal('ReleaseAddress'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
