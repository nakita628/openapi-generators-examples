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
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the token.' }),
          ),
          status: Schema.Literals(['active', 'inactive'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({
              description:
                'If inactive the token is inactive and requests using the token will be rejected.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthorizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
