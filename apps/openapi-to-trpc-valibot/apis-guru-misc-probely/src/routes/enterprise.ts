import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LoginSchema, TokenBodySchema, TokenSchema, TtlSchema } from '../components'

const t = initTRPC.create()

export const enterpriseRouter = t.router({
  postEnterpriseAuthObtain: t.procedure
    .input(LoginSchema)
    .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseAuthRefresh: t.procedure
    .input(v.partial(v.object({ token: TokenBodySchema })))
    .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseAuthRevoke: t.procedure
    .input(v.partial(v.object({ token: TokenBodySchema })))
    .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseAuthVerify: t.procedure
    .input(v.partial(v.object({ token: TokenBodySchema })))
    .output(v.partial(v.object({ token: TokenSchema, ttl: TtlSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
