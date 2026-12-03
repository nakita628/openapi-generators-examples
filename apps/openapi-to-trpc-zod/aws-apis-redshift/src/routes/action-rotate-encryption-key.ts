import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRotateEncryptionKeyRouter = t.router({
  getActionRotateEncryptionKey: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('RotateEncryptionKey'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRotateEncryptionKey: t.procedure
    .input(z.object({ Action: z.literal('RotateEncryptionKey'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
