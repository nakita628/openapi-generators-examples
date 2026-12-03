import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthenticationInfoQueryResultSchema, NameIdPairSchema } from '../components'

const t = initTRPC.create()

export const AuthRouter = t.router({
  getAuthKeys: t.procedure
    .output(Schema.toStandardSchemaV1(AuthenticationInfoQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.annotate({
            description: 'Name of the app using the authentication key.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthKeysKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'The access token to delete.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthPasswordResetProviders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthProviders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NameIdPairSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
