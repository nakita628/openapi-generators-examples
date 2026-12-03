import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDetachNetworkInterfaceRouter = t.router({
  getActionDetachNetworkInterface: t.procedure
    .input(
      z.object({
        AttachmentId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Force: z.boolean().exactOptional(),
        Action: z.literal('DetachNetworkInterface'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachNetworkInterface: t.procedure
    .input(
      z.object({ Action: z.literal('DetachNetworkInterface'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
