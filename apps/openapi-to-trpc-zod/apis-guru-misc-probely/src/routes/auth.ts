import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LoginSchema, TokenBodySchema, TokenSchema, TtlSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthObtain: t.procedure
    .input(LoginSchema)
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRefresh: t.procedure
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRevoke: t.procedure
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthVerify: t.procedure
    .input(z.object({ token: TokenBodySchema.exactOptional() }))
    .output(z.object({ token: TokenSchema.exactOptional(), ttl: TtlSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
