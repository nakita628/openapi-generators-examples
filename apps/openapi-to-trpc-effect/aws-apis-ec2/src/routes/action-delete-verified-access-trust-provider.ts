import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessTrustProviderRouter = t.router({
  getActionDeleteVerifiedAccessTrustProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VerifiedAccessTrustProviderId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          ClientToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DeleteVerifiedAccessTrustProvider'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessTrustProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteVerifiedAccessTrustProvider'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
