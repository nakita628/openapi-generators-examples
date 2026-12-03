import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppWebhooks202609AppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        targetUrl: v.pipe(
          v.string(),
          v.description('The URL to which webhook events will be sent. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
        throttling: ThrottlingSettingsSchema,
      }),
    )
    .output(SettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppWebhooks202609AppIdSettings: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppWebhooks202609AppIdSubscriptions: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SubscriptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppWebhooks202609AppIdSubscriptions: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        active: v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the subscription is active.'),
          v.metadata({ examples: [null] }),
        ),
        eventType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
          ),
          v.metadata({ examples: [null] }),
        ),
        eventTypeName: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing a human-readable name for the event type.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        objectTypeId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string representing the ID of the object type associated with the subscription.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string indicating the specific property name related to the event type, if applicable.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppWebhooks202609AppIdSubscriptionsBatchUpdate: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        inputs: v.pipe(
          v.array(SubscriptionBatchUpdateRequestSchema),
          v.description(
            'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(BatchResponseSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        subscriptionId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        subscriptionId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        subscriptionId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
