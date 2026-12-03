import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchResponseSubscriptionResponseSchema,
  SettingsResponseSchema,
  SubscriptionBatchUpdateRequestSchema,
  SubscriptionListResponseSchema,
  SubscriptionResponseSchema,
  ThrottlingSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const appWebhooksRouter = t.router({
  getAppWebhooks202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppWebhooks202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          targetUrl: Schema.String.annotate({
            description: 'The URL to which webhook events will be sent. It is a string.',
            jsonSchemaExamples: [null],
          }),
          throttling: ThrottlingSettingsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppWebhooks202609AppIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppWebhooks202609AppIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppWebhooks202609AppIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          active: Schema.Boolean.annotate({
            description: 'A boolean indicating whether the subscription is active.',
            jsonSchemaExamples: [null],
          }),
          eventType: Schema.Literals([
            'company.associationChange',
            'company.creation',
            'company.deletion',
            'company.merge',
            'company.propertyChange',
            'company.restore',
            'contact.associationChange',
            'contact.creation',
            'contact.deletion',
            'contact.merge',
            'contact.privacyDeletion',
            'contact.propertyChange',
            'contact.restore',
            'conversation.creation',
            'conversation.deletion',
            'conversation.newMessage',
            'conversation.privacyDeletion',
            'conversation.propertyChange',
            'deal.associationChange',
            'deal.creation',
            'deal.deletion',
            'deal.merge',
            'deal.propertyChange',
            'deal.restore',
            'event.completed',
            'line_item.associationChange',
            'line_item.creation',
            'line_item.deletion',
            'line_item.merge',
            'line_item.propertyChange',
            'line_item.restore',
            'object.associationChange',
            'object.creation',
            'object.deletion',
            'object.merge',
            'object.propertyChange',
            'object.restore',
            'product.creation',
            'product.deletion',
            'product.merge',
            'product.propertyChange',
            'product.restore',
            'ticket.associationChange',
            'ticket.creation',
            'ticket.deletion',
            'ticket.merge',
            'ticket.propertyChange',
            'ticket.restore',
          ]).annotate({
            description:
              'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
            jsonSchemaExamples: [null],
          }),
          eventTypeName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string providing a human-readable name for the event type.',
              jsonSchemaExamples: [null],
            }),
          ),
          objectTypeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string representing the ID of the object type associated with the subscription.',
              jsonSchemaExamples: [null],
            }),
          ),
          propertyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A string indicating the specific property name related to the event type, if applicable.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppWebhooks202609AppIdSubscriptionsBatchUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          inputs: Schema.Array(SubscriptionBatchUpdateRequestSchema).annotate({
            description:
              'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponseSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          subscriptionId: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          subscriptionId: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          subscriptionId: Schema.Number.check(Schema.isInt32()).annotate({
            jsonSchemaExamples: [null],
          }),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
              jsonSchemaExamples: [null],
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
