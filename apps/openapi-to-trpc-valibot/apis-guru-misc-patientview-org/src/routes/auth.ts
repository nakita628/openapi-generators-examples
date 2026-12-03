import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CredentialsSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure.input(CredentialsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAuthLogoutToken: t.procedure.input(v.object({ token: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthTokenBasicuserinformation: t.procedure.input(v.object({ token: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
