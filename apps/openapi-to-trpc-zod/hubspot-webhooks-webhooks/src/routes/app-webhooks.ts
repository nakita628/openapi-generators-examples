import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(SettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppWebhooks202609AppIdSettings: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        targetUrl: z
          .string()
          .meta({
            description: 'The URL to which webhook events will be sent. It is a string.',
            examples: [null],
          }),
        throttling: ThrottlingSettingsSchema,
      }),
    )
    .output(SettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppWebhooks202609AppIdSettings: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppWebhooks202609AppIdSubscriptions: t.procedure
    .input(z.object({ appId: z.int32().meta({ examples: [null] }) }))
    .output(SubscriptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppWebhooks202609AppIdSubscriptions: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        active: z
          .boolean()
          .meta({
            description: 'A boolean indicating whether the subscription is active.',
            examples: [null],
          }),
        eventType: z
          .enum([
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
          ])
          .meta({
            description:
              'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
            examples: [null],
          }),
        eventTypeName: z
          .string()
          .meta({
            description: 'A string providing a human-readable name for the event type.',
            examples: [null],
          })
          .exactOptional(),
        objectTypeId: z
          .string()
          .meta({
            description:
              'A string representing the ID of the object type associated with the subscription.',
            examples: [null],
          })
          .exactOptional(),
        propertyName: z
          .string()
          .meta({
            description:
              'A string indicating the specific property name related to the event type, if applicable.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppWebhooks202609AppIdSubscriptionsBatchUpdate: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        inputs: z
          .array(SubscriptionBatchUpdateRequestSchema)
          .meta({
            description:
              'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
            examples: [null],
          }),
      }),
    )
    .output(BatchResponseSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        subscriptionId: z.int32().meta({ examples: [null] }),
      }),
    )
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        subscriptionId: z.int32().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        subscriptionId: z.int32().meta({ examples: [null] }),
        active: z
          .boolean()
          .meta({
            description:
              'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
            examples: [null],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
