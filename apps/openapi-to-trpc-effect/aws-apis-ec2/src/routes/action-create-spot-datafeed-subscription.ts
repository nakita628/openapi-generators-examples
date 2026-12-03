import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateSpotDatafeedSubscriptionRouter = t.router({
  getActionCreateSpotDatafeedSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Prefix: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('CreateSpotDatafeedSubscription'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSpotDatafeedSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateSpotDatafeedSubscription'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
