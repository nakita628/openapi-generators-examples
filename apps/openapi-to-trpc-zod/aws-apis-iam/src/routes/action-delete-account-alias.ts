import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteAccountAliasRouter = t.router({
  getActionDeleteAccountAlias: t.procedure
    .input(
      z.object({
        AccountAlias: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/)
          .min(3)
          .max(63),
        Action: z.literal('DeleteAccountAlias'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAccountAlias: t.procedure
    .input(z.object({ Action: z.literal('DeleteAccountAlias'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
