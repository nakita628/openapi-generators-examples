import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure.output(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthLogout: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthRefresh: t.procedure.output(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthPasswordResetEmail: t.procedure.output(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthPasswordReset: t.procedure.output(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthLdapLogin: t.procedure.output(z.any()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
