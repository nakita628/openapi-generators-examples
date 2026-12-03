import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LoginSchema, TokenBodySchema, TokenSchema, TtlSchema } from '../components'

const t = initTRPC.create()

export const enterpriseRouter = t.router({
  postEnterpriseAuthObtain: t.procedure
    .input(LoginSchema)
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseAuthRefresh: t.procedure
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseAuthRevoke: t.procedure
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseAuthVerify: t.procedure
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
