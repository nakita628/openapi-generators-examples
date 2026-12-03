import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateConfigsNotificationEventSchema,
  UpdateConfigsNotificationEventSchema,
} from '../components'

export const getConfigsNotificationsEvents = os
  .route({
    method: 'GET',
    path: '/configs/notifications/events',
    tags: ['Configs'],
    summary: 'Get Subscribed Notification Events',
    description:
      'The get events service provides the list of events for which consumers subscribed to receive notifications. <br>',
  })
  .input(
    v.object({
      eventName: v.optional(v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfigsNotificationsEventsEventName = os
  .route({
    method: 'POST',
    path: '/configs/notifications/events/{eventName}',
    tags: ['Configs'],
    summary: 'Subscribe For Notification Event',
    description:
      'The subscribe events service is used to subscribe to an event for receiving notifications.<br>The callback URL, where the notification will be posted should be provided to this service.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br>Customers can subscribe to REFRESH,DATA_UPDATES and AUTO_REFRESH_UPDATES event.<br><br><b>Notes:</b><li>This service is not available in developer sandbox/test environment and will be made available for testing in your dedicated environment, once the contract is signed.<li>The content type has to be passed as application/json for the body parameter.</li>',
    successStatus: 201,
  })
  .input(
    v.object({
      eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
      event: CreateConfigsNotificationEventSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConfigsNotificationsEventsEventName = os
  .route({
    method: 'PUT',
    path: '/configs/notifications/events/{eventName}',
    tags: ['Configs'],
    summary: 'Update Notification Subscription',
    description:
      'The update events service is used to update the callback URL.<br>If the callback URL is invalid or inaccessible, the subscription will be unsuccessful, and an error will be thrown.<br><br><b>Note:</b> <li>The content type has to be passed as application/json for the body parameter. <br>',
    successStatus: 204,
  })
  .input(
    v.object({
      eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']),
      event: UpdateConfigsNotificationEventSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConfigsNotificationsEventsEventName = os
  .route({
    method: 'DELETE',
    path: '/configs/notifications/events/{eventName}',
    tags: ['Configs'],
    summary: 'Delete Notification Subscription',
    description: 'The delete events service is used to unsubscribe from an events service.<br>',
    successStatus: 204,
  })
  .input(v.object({ eventName: v.picklist(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigsPublicKey = os
  .route({
    method: 'GET',
    path: '/configs/publicKey',
    tags: ['Configs'],
    summary: 'Get Public Key',
    description:
      'The get public key service provides the public key that should be used to encrypt user credentials while invoking POST /providerAccounts and PUT /providerAccounts endpoints.<br>This service will only work if the PKI (public key infrastructure) feature is enabled for the customer.<br><br><b>Note:</b><li> The key in the response is a string in PEM format.</li><li>This endpoint is not available in the Sandbox environment and it is useful only if the PKI feature is enabled.</li>',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
