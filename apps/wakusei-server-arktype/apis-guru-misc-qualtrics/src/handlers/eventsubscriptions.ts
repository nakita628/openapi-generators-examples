import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventSubscriptionsResponseSchema, SubscribeToEventBodySchema } from '../components'

export const postEventsubscriptions = os
  .route({
    method: 'POST',
    path: '/eventsubscriptions/',
    summary: 'Triggers when a response is submitted to a qualtrics survey',
    description: 'Subscribe to response event',
    successDescription: 'OK - web hook registered',
  })
  .input(SubscribeToEventBodySchema)
  .output(EventSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsubscriptions = os
  .route({
    method: 'DELETE',
    path: '/eventsubscriptions/',
    summary: 'Remove subscription to response event',
    description: 'Remove event subscription',
  })
  .input(SubscribeToEventBodySchema)
  .output(EventSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/eventsubscriptions/{SubscriptionId}',
    summary: 'Get event subscriptions',
    description: 'Get event subscriptions',
    successDescription: 'Event subscriptions',
  })
  .input(type({ SubscriptionId: type('string') }))
  .output(EventSubscriptionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
