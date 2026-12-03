import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateAccountAliasRouter = t.router({
  getActionCreateAccountAlias: t.procedure
    .input(
      z.object({
        AccountAlias: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/)
          .min(3)
          .max(63),
        Action: z.literal('CreateAccountAlias'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAccountAlias: t.procedure
    .input(z.object({ Action: z.literal('CreateAccountAlias'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
