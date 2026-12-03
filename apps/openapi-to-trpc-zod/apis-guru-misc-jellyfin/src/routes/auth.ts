import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

const t = initTRPC.create()

export const AuthRouter = t.router({
  getAuthKeys: t.procedure.output(AuthenticationInfoQueryResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthKeys: t.procedure
    .input(
      z.object({
        app: z.string().meta({ description: 'Name of the app using the authentication key.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthKeysKey: t.procedure
    .input(z.object({ key: z.string().meta({ description: 'The access token to delete.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthPasswordResetProviders: t.procedure.output(z.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthProviders: t.procedure.output(z.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
