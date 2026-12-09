import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ProtectedResourceMetadataSchema, SubscriptionsSchema } from './components'

export const contract = {
  getWellKnownMercure: oc
    .route({
      method: 'GET',
      path: '/.well-known/mercure',
      summary: 'Subscribe to updates',
      successDescription: 'Event stream opened.',
    })
    .input(
      z.object({
        match: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        match_urlpattern: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        last_event_id: z.string().exactOptional(),
      }),
    ),
  postWellKnownMercure: oc.route({
    method: 'POST',
    path: '/.well-known/mercure',
    summary: 'Publish an update',
    successDescription: 'The id of this update',
  }),
  getWellKnownOauthProtectedResourceWellKnownMercure: oc
    .route({
      method: 'GET',
      path: '/.well-known/oauth-protected-resource/.well-known/mercure',
      summary: 'OAuth 2.0 protected resource metadata',
      description:
        'RFC 9728 protected resource metadata for the hub, advertising its resource identifier, accepted bearer methods, and (when configured) authorization servers.',
      successDescription: 'The protected resource metadata document',
    })
    .output(ProtectedResourceMetadataSchema),
  getWellKnownMercureSubscriptions: oc
    .route({
      method: 'GET',
      path: '/.well-known/mercure/subscriptions',
      summary: 'Active subscriptions',
      successDescription: 'The list of active subscriptions',
    })
    .output(SubscriptionsSchema),
  getWellKnownMercureSubscriptionsMatchTypeMatch: oc
    .route({
      method: 'GET',
      path: '/.well-known/mercure/subscriptions/{match_type}/{match}',
      summary: 'Active subscriptions for the given topic matcher',
      successDescription: 'The list of active subscriptions',
    })
    .input(z.object({ match_type: z.string(), match: z.string() }))
    .output(SubscriptionsSchema),
  getWellKnownMercureSubscriptionsMatchTypeMatchSubscriber: oc
    .route({
      method: 'GET',
      path: '/.well-known/mercure/subscriptions/{match_type}/{match}/{subscriber}',
      summary: 'Active subscription for the given matcher and subscriber',
      successDescription: 'The list of active subscriptions',
    })
    .input(z.object({ match_type: z.string(), match: z.string(), subscriber: z.string() }))
    .output(SubscriptionsSchema),
}
