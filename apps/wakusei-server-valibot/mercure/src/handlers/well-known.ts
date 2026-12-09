import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProtectedResourceMetadataSchema, SubscriptionsSchema } from '../components'

export const getWellKnownMercure = os
  .route({
    method: 'GET',
    path: '/.well-known/mercure',
    summary: 'Subscribe to updates',
    successDescription: 'Event stream opened.',
  })
  .input(
    v.object({
      match: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      match_urlpattern: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      last_event_id: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWellKnownMercure = os
  .route({
    method: 'POST',
    path: '/.well-known/mercure',
    summary: 'Publish an update',
    successDescription: 'The id of this update',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownOauthProtectedResourceWellKnownMercure = os
  .route({
    method: 'GET',
    path: '/.well-known/oauth-protected-resource/.well-known/mercure',
    summary: 'OAuth 2.0 protected resource metadata',
    description:
      'RFC 9728 protected resource metadata for the hub, advertising its resource identifier, accepted bearer methods, and (when configured) authorization servers.',
    successDescription: 'The protected resource metadata document',
  })
  .output(ProtectedResourceMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownMercureSubscriptions = os
  .route({
    method: 'GET',
    path: '/.well-known/mercure/subscriptions',
    summary: 'Active subscriptions',
    successDescription: 'The list of active subscriptions',
  })
  .output(SubscriptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownMercureSubscriptionsMatchTypeMatch = os
  .route({
    method: 'GET',
    path: '/.well-known/mercure/subscriptions/{match_type}/{match}',
    summary: 'Active subscriptions for the given topic matcher',
    successDescription: 'The list of active subscriptions',
  })
  .input(v.object({ match_type: v.string(), match: v.string() }))
  .output(SubscriptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWellKnownMercureSubscriptionsMatchTypeMatchSubscriber = os
  .route({
    method: 'GET',
    path: '/.well-known/mercure/subscriptions/{match_type}/{match}/{subscriber}',
    summary: 'Active subscription for the given matcher and subscriber',
    successDescription: 'The list of active subscriptions',
  })
  .input(v.object({ match_type: v.string(), match: v.string(), subscriber: v.string() }))
  .output(SubscriptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
