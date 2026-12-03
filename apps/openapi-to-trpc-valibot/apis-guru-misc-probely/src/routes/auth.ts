import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LoginSchema, TokenBodySchema, TokenSchema, TtlSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthObtain: t.procedure
    .input(LoginSchema)
    .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRefresh: t.procedure
    .input(v.partial(v.object({ token: TokenBodySchema })))
    .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRevoke: t.procedure
    .input(v.partial(v.object({ token: TokenBodySchema })))
    .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthVerify: t.procedure
    .input(v.partial(v.object({ token: TokenBodySchema })))
    .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
