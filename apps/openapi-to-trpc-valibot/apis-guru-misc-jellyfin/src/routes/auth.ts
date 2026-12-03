import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

const t = initTRPC.create()

export const AuthRouter = t.router({
  getAuthKeys: t.procedure.output(AuthenticationInfoQueryResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthKeys: t.procedure
    .input(
      v.object({
        app: v.pipe(v.string(), v.description('Name of the app using the authentication key.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthKeysKey: t.procedure
    .input(v.object({ key: v.pipe(v.string(), v.description('The access token to delete.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthPasswordResetProviders: t.procedure.output(v.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthProviders: t.procedure.output(v.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
