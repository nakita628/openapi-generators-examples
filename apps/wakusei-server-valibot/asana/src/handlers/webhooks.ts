import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  NextPageSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookUpdateRequestSchema,
} from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Get multiple webhooks',
    description:
      '<b>Required scope: </b><code>webhooks:read</code>\n\nGet the compact representation of all webhooks your app has registered for the authenticated user in the given workspace.',
    successDescription: 'Successfully retrieved the requested webhooks.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      workspace: v.string(),
      resource: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'active',
              'created_at',
              'delivery_retry_count',
              'failure_deletion_timestamp',
              'filters',
              'filters.action',
              'filters.fields',
              'filters.resource_subtype',
              'last_failure_at',
              'last_failure_content',
              'last_success_at',
              'next_attempt_after',
              'offset',
              'path',
              'resource',
              'resource.name',
              'target',
              'uri',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(WebhookResponseSchema), next_page: NextPageSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Establish a webhook',
    description:
      '<b>Required scope: </b><code>webhooks:write</code>\n\nEstablishing a webhook is a two-part process. First, a simple HTTP POST\nrequest initiates the creation similar to creating any other resource.\n\nNext, in the middle of this request comes the confirmation handshake.\nWhen a webhook is created, we will send a test POST to the target with an\n`X-Hook-Secret` header. The target must respond with a `200 OK` or `204\nNo Content` and a matching `X-Hook-Secret` header to confirm that this\nwebhook subscription is indeed expected. We strongly recommend storing\nthis secret to be used to verify future webhook event signatures.\n\nThe POST request to create the webhook will then return with the status\nof the request. If you do not acknowledge the webhook’s confirmation\nhandshake it will fail to setup, and you will receive an error in\nresponse to your attempt to create it. This means you need to be able to\nreceive and complete the webhook *while* the POST request is in-flight\n(in other words, have a server that can handle requests asynchronously).\n\nInvalid hostnames like localhost will receive a 403 Forbidden status code.\n\n```\n# Request\ncurl -H "Authorization: Bearer <personal_access_token>" \\\n-X POST https://app.asana.com/api/1.0/webhooks \\\n-d "resource=8675309" \\\n-d "target=https://example.com/receive-webhook/7654"\n```\n\n```\n# Handshake sent to https://example.com/\nPOST /receive-webhook/7654\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Handshake response sent by example.com\nHTTP/1.1 200\nX-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81\n```\n\n```\n# Response\nHTTP/1.1 201\n{\n  "data": {\n    "gid": "43214",\n    "resource": {\n      "gid": "8675309",\n      "name": "Bugs"\n    },\n    "target": "https://example.com/receive-webhook/7654",\n    "active": false,\n    "last_success_at": null,\n    "last_failure_at": null,\n    "last_failure_content": null\n  },\n  "X-Hook-Secret": "b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81"\n}\n```',
    successStatus: 201,
    successDescription: 'Successfully created the requested webhook.',
  })
  .input(
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'active',
              'created_at',
              'delivery_retry_count',
              'failure_deletion_timestamp',
              'filters',
              'filters.action',
              'filters.fields',
              'filters.resource_subtype',
              'last_failure_at',
              'last_failure_content',
              'last_success_at',
              'next_attempt_after',
              'resource',
              'resource.name',
              'target',
            ]),
          ),
        ),
      ),
      data: v.optional(WebhookRequestSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: WebhookResponseSchema,
        'X-Hook-Secret': v.pipe(
          v.string(),
          v.description('The secret to be used to verify future webhook event signatures.'),
          v.metadata({
            examples: ['b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81'],
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookGid = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhook_gid}',
    tags: ['Webhooks'],
    summary: 'Get a webhook',
    description:
      '<b>Required scope: </b><code>webhooks:read</code>\n\nReturns the full record for the given webhook.',
    successDescription: 'Successfully retrieved the requested webhook.',
  })
  .input(
    v.object({
      webhook_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'active',
              'created_at',
              'delivery_retry_count',
              'failure_deletion_timestamp',
              'filters',
              'filters.action',
              'filters.fields',
              'filters.resource_subtype',
              'last_failure_at',
              'last_failure_content',
              'last_success_at',
              'next_attempt_after',
              'resource',
              'resource.name',
              'target',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: WebhookResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksWebhookGid = os
  .route({
    method: 'PUT',
    path: '/webhooks/{webhook_gid}',
    tags: ['Webhooks'],
    summary: 'Update a webhook',
    description:
      "<b>Required scope: </b><code>webhooks:write</code>\n\nAn existing webhook's filters can be updated by making a PUT request on the URL for that webhook. Note that the webhook's previous `filters` array will be completely overwritten by the `filters` sent in the PUT request.",
    successDescription: 'Successfully updated the webhook.',
  })
  .input(
    v.object({
      webhook_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'active',
              'created_at',
              'delivery_retry_count',
              'failure_deletion_timestamp',
              'filters',
              'filters.action',
              'filters.fields',
              'filters.resource_subtype',
              'last_failure_at',
              'last_failure_content',
              'last_success_at',
              'next_attempt_after',
              'resource',
              'resource.name',
              'target',
            ]),
          ),
        ),
      ),
      data: v.optional(WebhookUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: WebhookResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksWebhookGid = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhook_gid}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook',
    description:
      '<b>Required scope: </b><code>webhooks:delete</code>\n\nThis method *permanently* removes a webhook. Note that it may be possible to receive a request that was already in flight after deleting the webhook, but no further requests will be issued.',
    successDescription: 'Successfully retrieved the requested webhook.',
  })
  .input(
    v.object({
      webhook_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
