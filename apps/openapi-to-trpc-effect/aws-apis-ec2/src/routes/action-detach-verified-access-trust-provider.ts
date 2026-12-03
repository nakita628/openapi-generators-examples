import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDetachVerifiedAccessTrustProviderRouter = t.router({
  getActionDetachVerifiedAccessTrustProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VerifiedAccessInstanceId: Schema.String,
          VerifiedAccessTrustProviderId: Schema.String,
          ClientToken: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DetachVerifiedAccessTrustProvider'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachVerifiedAccessTrustProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DetachVerifiedAccessTrustProvider'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
