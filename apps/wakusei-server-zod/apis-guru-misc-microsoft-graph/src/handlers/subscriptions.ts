import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphSubscriptionSchema } from '../components'

export const getSubscriptions = os
  .route({
    method: 'GET',
    path: '/subscriptions',
    tags: ['subscriptions.subscription'],
    summary: 'List subscriptions',
    description:
      "Retrieve the properties and relationships of webhook subscriptions, based on the app ID, the user, and the user's role with a tenant. The content of the response depends on the context in which the app is calling; for details, see the scenarios in the Permissions section.",
  })
  .input(
    z.object({
      $search: z.string().exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'applicationId',
                  'changeType',
                  'clientState',
                  'creatorId',
                  'encryptionCertificate',
                  'encryptionCertificateId',
                  'expirationDateTime',
                  'includeResourceData',
                  'latestSupportedTlsVersion',
                  'lifecycleNotificationUrl',
                  'notificationQueryOptions',
                  'notificationUrl',
                  'notificationUrlAppId',
                  'resource',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptions = os
  .route({
    method: 'POST',
    path: '/subscriptions',
    tags: ['subscriptions.subscription'],
    summary: 'Create subscription',
    description:
      'Subscribes a listener application to receive change notifications when the requested type of changes occur to the specified resource in Microsoft Graph. See the table in the Permissions section for the list of resources that support subscribing to change notifications.  Some resources support the option to include encrypted resource data in change notifications. These resources include chatMessage, contact, event, message, and presence. For more information, see Set up change notifications that include resource data and Change notifications for Outlook resources in Microsoft Graph.',
    successStatus: 201,
  })
  .input(MicrosoftGraphSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionsSubscriptionId = os
  .route({
    method: 'GET',
    path: '/subscriptions/{subscription-id}',
    tags: ['subscriptions.subscription'],
    summary: 'Get subscription',
    description:
      'Retrieve the properties and relationships of a subscription. See the table in the Permissions section for the list of resources that support subscribing to change notifications.',
  })
  .input(
    z.object({
      'subscription-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'applicationId',
                  'changeType',
                  'clientState',
                  'creatorId',
                  'encryptionCertificate',
                  'encryptionCertificateId',
                  'expirationDateTime',
                  'includeResourceData',
                  'latestSupportedTlsVersion',
                  'lifecycleNotificationUrl',
                  'notificationQueryOptions',
                  'notificationUrl',
                  'notificationUrlAppId',
                  'resource',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubscriptionsSubscriptionId = os
  .route({
    method: 'DELETE',
    path: '/subscriptions/{subscription-id}',
    tags: ['subscriptions.subscription'],
    summary: 'Delete subscription',
    description:
      'Delete a subscription. For the list of resources that support subscribing to change notifications, see the table in the Permissions section.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'subscription-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSubscriptionsSubscriptionId = os
  .route({
    method: 'PATCH',
    path: '/subscriptions/{subscription-id}',
    tags: ['subscriptions.subscription'],
    summary: 'Update subscription',
    description:
      'Renew a subscription by extending its expiry time. The table in the Permissions section lists the resources that support subscribing to change notifications. Subscriptions expire after a length of time that varies by resource type. In order to avoid missing change notifications, an app should renew its subscriptions well in advance of their expiry date. See subscription for maximum length of a subscription for each resource type.',
  })
  .input(z.object({ 'subscription-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubscriptionsSubscriptionIdMicrosoftGraphReauthorize = os
  .route({
    method: 'POST',
    path: '/subscriptions/{subscription-id}/microsoft.graph.reauthorize',
    tags: ['subscriptions.Actions'],
    summary: 'Invoke action reauthorize',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'subscription-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
