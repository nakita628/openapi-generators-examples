import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteKeyPairRouter = t.router({
  getActionDeleteKeyPair: t.procedure
    .input(
      z.object({
        KeyName: z.string().exactOptional(),
        KeyPairId: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteKeyPair'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteKeyPair: t.procedure
    .input(z.object({ Action: z.literal('DeleteKeyPair'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
