import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateAccountAliasRouter = t.router({
  getActionCreateAccountAlias: t.procedure
    .input(
      v.object({
        AccountAlias: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$/),
          v.minCodePoints(3),
          v.maxCodePoints(63),
        ),
        Action: v.literal('CreateAccountAlias'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAccountAlias: t.procedure
    .input(v.object({ Action: v.literal('CreateAccountAlias'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
