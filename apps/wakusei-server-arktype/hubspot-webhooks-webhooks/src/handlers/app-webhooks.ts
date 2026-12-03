import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchResponseSubscriptionResponseSchema,
  SettingsResponseSchema,
  SubscriptionBatchUpdateRequestSchema,
  SubscriptionListResponseSchema,
  SubscriptionResponseSchema,
  ThrottlingSettingsSchema,
} from '../components'

export const getAppWebhooks202609AppIdSettings = os
  .route({
    method: 'GET',
    path: '/app-webhooks/2026-09/{appId}/settings',
    tags: ['Basic'],
    summary: 'Read webhook settings',
    description:
      'Retrieve the webhook settings for the specified app, including the webhook’s target URL, throttle configuration, and create/update date.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(SettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppWebhooks202609AppIdSettings = os
  .route({
    method: 'PUT',
    path: '/app-webhooks/2026-09/{appId}/settings',
    tags: ['Basic'],
    summary: 'Update webhook settings',
    description: 'Update webhook settings for the specified app.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      targetUrl: type('string').describe(
        'The URL to which webhook events will be sent. It is a string.',
      ),
      throttling: ThrottlingSettingsSchema,
    }),
  )
  .output(SettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppWebhooks202609AppIdSettings = os
  .route({
    method: 'DELETE',
    path: '/app-webhooks/2026-09/{appId}/settings',
    tags: ['Basic'],
    summary: 'Delete webhook settings',
    description:
      'Delete the webhook settings for the specified app. Event subscriptions will not be deleted, but will be paused until another webhook is created.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppWebhooks202609AppIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/app-webhooks/2026-09/{appId}/subscriptions',
    tags: ['Basic'],
    summary: 'Read event subscriptions',
    description: 'Retrieve event subscriptions for the specified app.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(SubscriptionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppWebhooks202609AppIdSubscriptions = os
  .route({
    method: 'POST',
    path: '/app-webhooks/2026-09/{appId}/subscriptions',
    tags: ['Basic'],
    summary: 'Create an event subscription',
    description: 'Create new event subscription for the specified app.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      active: type('boolean').describe('A boolean indicating whether the subscription is active.'),
      eventType: type
        .enumerated(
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
        )
        .describe(
          'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
        ),
      'eventTypeName?': type('string').describe(
        'A string providing a human-readable name for the event type.',
      ),
      'objectTypeId?': type('string').describe(
        'A string representing the ID of the object type associated with the subscription.',
      ),
      'propertyName?': type('string').describe(
        'A string indicating the specific property name related to the event type, if applicable.',
      ),
    }),
  )
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppWebhooks202609AppIdSubscriptionsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/app-webhooks/2026-09/{appId}/subscriptions/batch/update',
    tags: ['Batch'],
    summary: 'Batch create event subscriptions',
    description: 'Batch create event subscriptions for the specified app.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      inputs: type(SubscriptionBatchUpdateRequestSchema)
        .array()
        .describe(
          'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
        ),
    }),
  )
  .output(BatchResponseSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppWebhooks202609AppIdSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
    tags: ['Basic'],
    summary: 'Read an event subscription',
    description: 'Retrieve a specific event subscription by ID.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      subscriptionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppWebhooks202609AppIdSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
    tags: ['Basic'],
    summary: 'Delete event subscription',
    description: 'Delete an existing event subscription by ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      subscriptionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppWebhooks202609AppIdSubscriptionsSubscriptionId = os
  .route({
    method: 'PATCH',
    path: '/app-webhooks/2026-09/{appId}/subscriptions/{subscriptionId}',
    tags: ['Basic'],
    summary: 'Update an event subscription',
    description: 'Update an existing event subscription by ID.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      subscriptionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'active?': type('boolean').describe(
        'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
      ),
      'enabled?': type('boolean'),
    }),
  )
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
