import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const verifyEmailRouter = t.router({
  putVerifyEmail: t.procedure
    .input(
      v.object({
        include: v.optional(v.array(v.string())),
        user_token: v.pipe(
          v.string(),
          v.description('User verification token'),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifyEmail: t.procedure
    .input(v.object({ login: v.string(), include: v.optional(v.array(v.string())) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
