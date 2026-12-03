import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionRemoveSourceIdentifierFromSubscriptionRouter = t.router({
  getActionRemoveSourceIdentifierFromSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SubscriptionName: Schema.String,
          SourceIdentifier: Schema.String,
          Action: Schema.Literal('RemoveSourceIdentifierFromSubscription'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveSourceIdentifierFromSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RemoveSourceIdentifierFromSubscription'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
