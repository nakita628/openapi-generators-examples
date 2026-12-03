import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetSubscriptionAttributesRouter = t.router({
  getActionSetSubscriptionAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SubscriptionArn: Schema.String,
          AttributeName: Schema.String,
          AttributeValue: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('SetSubscriptionAttributes'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSubscriptionAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetSubscriptionAttributes'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
