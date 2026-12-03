import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ScopeDomainSchema,
  TokenAdminRelianceSchema,
  TokenIntrospectionSchema,
} from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensListScopes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ScopeDomainSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensIntrospect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          method: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenIntrospectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensAdminReliance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
          read_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TokenAdminRelianceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
