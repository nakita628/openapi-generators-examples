import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EventListSchema,
  EventSchema,
  EventTypeListSchema,
  SimulateEventSchema,
  VerifyWebhookSignatureResponseSchema,
  VerifyWebhookSignatureSchema,
  WebhookIdsListSchema,
  WebhookListSchema,
  WebhookLookupListSchema,
  WebhookSchema,
  WebhooksLookupSchema,
} from '../components'

export const getV1NotificationsWebhooks = os
  .route({
    method: 'GET',
    path: '/v1/notifications/webhooks',
    tags: ['webhooks'],
    summary: 'List webhooks',
    description: 'Lists webhooks for an app.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists webhooks with webhook details.',
  })
  .input(
    v.object({
      anchor_type: v.optional(v.optional(v.picklist(['APPLICATION', 'ACCOUNT']), 'APPLICATION')),
    }),
  )
  .output(WebhookListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NotificationsWebhooks = os
  .route({
    method: 'POST',
    path: '/v1/notifications/webhooks',
    tags: ['webhooks'],
    summary: 'Create webhook',
    description: 'Subscribes your webhook listener to events.',
    successStatus: 201,
    successDescription:
      'A successful request returns the HTTP `201 Created` status code and a JSON response body with a [`webhook`](/docs/api/webhooks/v1/#definition-webhook) object that includes the webhook ID for later use.',
  })
  .input(WebhookSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NotificationsWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/v1/notifications/webhooks/{webhook_id}',
    tags: ['webhooks'],
    summary: 'Show webhook details',
    description: 'Shows details for a webhook, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows webhook details.',
  })
  .input(v.object({ webhook_id: v.string() }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1NotificationsWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/v1/notifications/webhooks/{webhook_id}',
    tags: ['webhooks'],
    summary: 'Delete webhook',
    description: 'Deletes a webhook, by ID.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(v.object({ webhook_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1NotificationsWebhooksWebhookId = os
  .route({
    method: 'PATCH',
    path: '/v1/notifications/webhooks/{webhook_id}',
    tags: ['webhooks'],
    summary: 'Update webhook',
    description:
      'Updates a webhook to replace webhook fields with new values. Supports only the `replace` operation. Pass a `json_patch` object with `replace` operation and `path`, which is `/url` for a URL or `/event_types` for events. The `value` is either the URL or a list of events.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows webhook details.',
  })
  .input(v.object({ webhook_id: v.string() }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NotificationsWebhooksWebhookIdEventTypes = os
  .route({
    method: 'GET',
    path: '/v1/notifications/webhooks/{webhook_id}/event-types',
    tags: ['webhooks'],
    summary: 'List event subscriptions for webhook',
    description: 'Lists event subscriptions for a webhook, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists event subscriptions for a webhook.',
  })
  .input(v.object({ webhook_id: v.string() }))
  .output(EventTypeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NotificationsWebhooksLookup = os
  .route({
    method: 'GET',
    path: '/v1/notifications/webhooks-lookup',
    tags: ['webhooks-lookup'],
    summary: 'List webhook lookups',
    description: 'Lists webhook lookups.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists webhook lookups with webhook lookup details.',
  })
  .output(WebhookLookupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NotificationsWebhooksLookup = os
  .route({
    method: 'POST',
    path: '/v1/notifications/webhooks-lookup',
    tags: ['webhooks-lookup'],
    summary: 'Create webhook lookup',
    description:
      "Creates a webhook lookup. A webhook lookup ties the API caller's REST API app to the subject account (or, if no subject is specified, to the API caller's account). If a webhook event is generated for an event that is tied to the account but not to a particular REST API app (for example, payments initiated with the NVP/SOAP APIs or through the user interface on PayPal.com), those webhook events will treated as if they were intended for the REST API app registered in the webhook lookup instead. Webhook events will then be delivered to any webhooks registered to that REST API app.",
    successStatus: 201,
    successDescription:
      'A successful request returns the HTTP `201 Created` status code and a JSON response body that shows webhook lookup details.',
  })
  .output(WebhooksLookupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NotificationsWebhooksLookupWebhookLookupId = os
  .route({
    method: 'GET',
    path: '/v1/notifications/webhooks-lookup/{webhook_lookup_id}',
    tags: ['webhooks-lookup'],
    summary: 'Show webhook lookup details',
    description: 'Shows details for a webhook lookup, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows webhook lookup details.',
  })
  .input(v.object({ webhook_lookup_id: v.string() }))
  .output(WebhooksLookupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1NotificationsWebhooksLookupWebhookLookupId = os
  .route({
    method: 'DELETE',
    path: '/v1/notifications/webhooks-lookup/{webhook_lookup_id}',
    tags: ['webhooks-lookup'],
    summary: 'Delete webhook lookup',
    description: 'Deletes a webhook lookup, by ID.',
    successStatus: 204,
    successDescription:
      'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
  })
  .input(v.object({ webhook_lookup_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NotificationsVerifyWebhookSignature = os
  .route({
    method: 'POST',
    path: '/v1/notifications/verify-webhook-signature',
    tags: ['verify-webhook-signature'],
    summary: 'Verify webhook signature',
    description: 'Verifies a webhook signature.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows the verification status.',
  })
  .input(VerifyWebhookSignatureSchema)
  .output(VerifyWebhookSignatureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NotificationsWebhooksEventTypes = os
  .route({
    method: 'GET',
    path: '/v1/notifications/webhooks-event-types',
    tags: ['webhooks-event-types'],
    summary: 'List available events',
    description:
      'Lists available events to which any webhook can subscribe. For a list of supported events, see [Webhook event names](/docs/api/notifications/webhooks/event-names/).',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists available events to which any webhook can subscribe.',
  })
  .output(EventTypeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NotificationsWebhooksEvents = os
  .route({
    method: 'GET',
    path: '/v1/notifications/webhooks-events',
    tags: ['webhooks-events'],
    summary: 'List event notifications',
    description: 'Lists webhooks event notifications. Use query parameters to filter the response.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists webhooks event notifications.',
  })
  .input(
    v.object({
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      start_time: v.optional(v.string()),
      end_time: v.optional(v.string()),
      transaction_id: v.optional(v.string()),
      event_type: v.optional(v.string()),
    }),
  )
  .output(EventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NotificationsWebhooksEventsEventId = os
  .route({
    method: 'GET',
    path: '/v1/notifications/webhooks-events/{event_id}',
    tags: ['webhooks-events'],
    summary: 'Show event notification details',
    description: 'Shows details for a webhooks event notification, by ID.',
    successDescription:
      'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows webhooks event notification details.',
  })
  .input(v.object({ event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)) }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NotificationsWebhooksEventsEventIdResend = os
  .route({
    method: 'POST',
    path: '/v1/notifications/webhooks-events/{event_id}/resend',
    tags: ['webhooks-events'],
    summary: 'Resend event notification',
    description:
      'Resends a webhook event notification, by ID. Any pending notifications are not resent.',
    successStatus: 202,
    successDescription:
      'A successful request returns the HTTP `202 Accepted` status code and a JSON response body that shows webhook event notification details.',
  })
  .input(
    v.object({
      event_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.maxCodePoints(50)),
      webhook_ids: v.optional(WebhookIdsListSchema),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NotificationsSimulateEvent = os
  .route({
    method: 'POST',
    path: '/v1/notifications/simulate-event',
    tags: ['simulate-event'],
    summary: 'Simulate webhook event',
    description:
      'Simulates a webhook event. In the JSON request body, specify a sample payload.<br>You need to subscribe to the following webhook events for Pay upon Invoice:<br><table><thead><tr><th>Event</th><th>Trigger</th></tr></thead><tbody><tr><td><code>PAYMENT.CAPTURE.COMPLETED</code></td><td>A payment capture completes.</td></tr><tr><td><code>PAYMENT.CAPTURE.DENIED</code></td><td>A payment capture is denied.</td></tr><tr><td><code>CHECKOUT.PAYMENT-APPROVAL.REVERSED</code></td><td>PayPal reverses a payment capture.</td></tr></tbody></table>',
    successStatus: 202,
    successDescription:
      'A successful request returns the HTTP `202 Accepted` status code and a JSON response body that shows details for the mock event.',
  })
  .input(SimulateEventSchema)
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
