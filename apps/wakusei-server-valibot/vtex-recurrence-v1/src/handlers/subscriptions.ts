import { os } from '@orpc/server'
import * as v from 'valibot'
import { UpdaterecurrenceRequestSchema, UpdaterecurrencesettingsRequestSchema } from '../components'

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['Miscellaneous'],
    summary: 'Get Subscriptions',
    description:
      "Retrieves a given Subscription (formerly recurrence). There are three options of filtering your Subscruptions v1. It's possible to get a list of all Subscriptions v1, by not adding any query params to your request, and simply executing a call to the url. It is also possible to list the Subscriptions by email, filtering by the email query param. And finnally, it is possible to list recurrences with failures on the last execution cycle, filtering by the cycleStatus query param.",
  })
  .input(
    v.object({
      email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{email}}'] }))),
      cycleStatus: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{{cycleStatus}}'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptions = os
  .route({
    method: 'PUT',
    path: '/subscriptions',
    tags: ['Miscellaneous'],
    summary: 'Update Subscription',
    description: 'Updates details of a given Subscription (formerly recurrence).',
  })
  .input(UpdaterecurrenceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsMe = os
  .route({
    method: 'GET',
    path: '/subscriptions/me',
    tags: ['Miscellaneous'],
    summary: 'Get self Subscription',
    description: 'Lists details of your self Subscription (formerly Recurrence).',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSettings = os
  .route({
    method: 'GET',
    path: '/subscriptions/settings',
    tags: ['Miscellaneous'],
    summary: 'Get Subscription settings',
    description: "Retrieves your store's Subscriptions' (formerly recurrence) settings.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubscriptionsSettings = os
  .route({
    method: 'PUT',
    path: '/subscriptions/settings',
    tags: ['Miscellaneous'],
    summary: 'Update Subscription settings',
    description:
      "Updates the Subscriptions' (formerly Recurrence) settings of your store by salesChannel and defaultSLA.",
  })
  .input(UpdaterecurrencesettingsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsRecurrenceId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{recurrenceId}',
    tags: ['Miscellaneous'],
    summary: 'Get Subscription by recurrenceId',
    description: 'Retrieves a given Subscription (formerly recurrence) by recurrenceId.',
  })
  .input(v.object({ recurrenceId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsRecurrenceId = os
  .route({
    method: 'PATCH',
    path: '/subscriptions/{recurrenceId}',
    tags: ['Miscellaneous'],
    summary: 'Update partial Subscription',
    description: 'Updates partial information of a given subscription (formerly Recurrence).',
  })
  .input(
    v.object({
      recurrenceId: v.string(),
      deliveryDay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      deliveryWeekday: v.string(),
      status: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsRecurrenceIdAddresses = os
  .route({
    method: 'GET',
    path: '/subscriptions/{recurrenceId}/addresses',
    tags: ['Miscellaneous'],
    summary: 'Get Subscription addresses',
    description:
      'Retrieves the addresses attached to a given subscription (formerly recurrence) by recurrenceId.',
  })
  .input(v.object({ recurrenceId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsRecurrenceIdItems = os
  .route({
    method: 'POST',
    path: '/subscriptions/{recurrenceId}/items',
    tags: ['Miscellaneous'],
    summary: 'Add Subscription item',
    description: 'Adds an item to a Subscription (formerly Recurrence).',
  })
  .input(v.object({ recurrenceId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsRecurrenceIdReindex = os
  .route({
    method: 'PATCH',
    path: '/subscriptions/{recurrenceId}/reindex',
    tags: ['Miscellaneous'],
    summary: 'Reindex Subscription',
    description:
      'Alters the frequency of a given Subscription (formerly Recurrence) by changing period and interval.',
  })
  .input(v.object({ recurrenceId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsRecurrenceidAccounts = os
  .route({
    method: 'GET',
    path: '/subscriptions/{recurrenceid}/accounts',
    tags: ['Miscellaneous'],
    summary: 'Get payment accounts',
    description:
      'Lists payment accounts of a given Subscription (formerly Recurrence) by recurrenceId.',
  })
  .input(v.object({ recurrenceid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
