import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  WebhookCollectionResponseSchema,
  WebhookResponseSchema,
  WebhookTriggersSchema,
} from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Get Webhooks List',
    description:
      'Returns a list of Webhooks. By default, this will return metadata on all Webhooks within the account. ',
    successDescription: 'Successful Operation',
  })
  .input(
    v.object({
      include: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
    }),
  )
  .output(WebhookCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Add A New Webhook',
    description:
      'Create a new Webhook on your account. Creating a Webhook will require an endpoint URL, a path, what events should trigger a webhook, and what request version to use. ',
    successStatus: 201,
  })
  .input(
    v.object({
      endpointUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The endpoint is where the webhook request will be sent.'),
        v.metadata({ examples: ['https://example.com/webhook'] }),
      ),
      resource: v.optional(
        v.pipe(
          v.string(),
          v.description('Resource identifier for the top folder this webhook is associated with'),
          v.metadata({ examples: ['/uploads-folder'] }),
        ),
      ),
      responseVersion: v.optional(
        v.pipe(
          v.picklist(['v1', 'v2']),
          v.description(
            'What version of webhook request should be sent to the endpoint URL when messages are sent',
          ),
          v.metadata({ examples: ['v2'] }),
        ),
      ),
      triggers: v.optional(WebhookTriggersSchema),
    }),
  )
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksRegenerateTokenId = os
  .route({
    method: 'POST',
    path: '/webhooks/regenerate-token/{id}',
    tags: ['Webhooks'],
    summary: 'Regenerate security token',
    description:
      'This endpoint will allow you to regenerate the security token for a webhook if you believe it’s been compromised in any way. ',
    successDescription: 'Successful Operation',
  })
  .input(v.object({ id: v.string() }))
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksResendActivityId = os
  .route({
    method: 'POST',
    path: '/webhooks/resend/{activityId}',
    tags: ['Webhooks'],
    summary: 'Resend a webhook message',
    description:
      'This endpoint will allow you to resend a webhook that was previously sent. Resent webhooks will send exactly the same as the original webhook with the exception of the “sent” timestamp. Activity IDs can be retrieve from the webhook logs in your account or via GET /activity/webhooks',
    successDescription: 'Successful operation',
  })
  .input(v.object({ activityId: v.string() }))
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksId = os
  .route({
    method: 'GET',
    path: '/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Get info for a webhook',
    description:
      'Returns the metadata for a specific webhook. Webhook IDs can be retrieve from GET /webhooks',
    successDescription: 'Successful Operation',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      include: v.optional(v.string()),
    }),
  )
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Delete a webhook',
    description:
      'Deleted the specified webhook. This will not affect logs or any resources the webhook is connected to. ',
    successDescription: 'Sucessful operation',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhooksId = os
  .route({
    method: 'PATCH',
    path: '/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Update a webhook',
    description:
      'Update the specified webhook. Updated webhooks will take effect immediately and could impact active workflows. Please be certain the webhook is not currently in use prior to updating. \n\nYou only need to send the portions of the webhook configuration you wish to change, rather than the entire webhook object.',
    successDescription: 'Successful Operation',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      endpointUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('New endpoint URL to use for the webhook configuration'),
          v.metadata({ examples: ['https://example.com/new-endpoint'] }),
        ),
      ),
      resource: v.optional(
        v.pipe(
          v.string(),
          v.description('Resource identifier of the top folder watched by this webhook.'),
          v.metadata({ examples: ['/newfolder'] }),
        ),
      ),
      responseVersion: v.optional(
        v.pipe(
          v.picklist(['v2', 'v1']),
          v.description('Version of the webhooks message to send to the endpoint'),
          v.metadata({ examples: ['v1'] }),
        ),
      ),
      triggers: v.optional(WebhookTriggersSchema),
    }),
  )
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
