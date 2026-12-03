import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAnEventSubscriptionParametersSchema,
  EventSubscriptionListSchema,
  EventSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const eventSubscriptionsRouter = t.router({
  getEventSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSubscriptionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnEventSubscriptionParametersSchema))
    .output(Schema.toStandardSchemaV1(EventSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventSubscriptionsEventSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_subscription_id: Schema.String.annotate({
            description: 'The identifier of the Event Subscription.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSubscriptionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventSubscriptionsEventSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_subscription_id: Schema.String.annotate({
            description: 'The identifier of the Event Subscription.',
          }),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'disabled', 'deleted']).annotate({
              description: 'The status to update the Event Subscription with.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
