import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteIdentityRouter = t.router({
  getActionDeleteIdentity: t.procedure
    .input(
      z.object({
        Identity: z.string(),
        Action: z.literal('DeleteIdentity'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIdentity: t.procedure
    .input(z.object({ Action: z.literal('DeleteIdentity'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
