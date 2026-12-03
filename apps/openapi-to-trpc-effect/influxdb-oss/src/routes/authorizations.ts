import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AuthorizationPostRequestSchema,
  AuthorizationSchema,
  AuthorizationsSchema,
} from '../components'

const t = initTRPC.create()

export const authorizationsRouter = t.router({
  getAuthorizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorizationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizations: t.procedure
    .input(Schema.toStandardSchemaV1(AuthorizationPostRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthorizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthorizationsAuthID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuthorizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthorizationsAuthID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthorizationsAuthID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authID: Schema.String,
          status: Schema.Literals(['active', 'inactive'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({
              description:
                'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
            }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the token.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
