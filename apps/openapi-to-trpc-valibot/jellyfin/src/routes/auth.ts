import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

const t = initTRPC.create()

export const AuthRouter = t.router({
  getAuthKeys: t.procedure.output(AuthenticationInfoQueryResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthKeys: t.procedure.input(v.object({ app: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAuthKeysKey: t.procedure.input(v.object({ key: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthPasswordResetProviders: t.procedure.output(v.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthProviders: t.procedure.output(v.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
