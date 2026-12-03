import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      include: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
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
    z.object({
      endpointUrl: z
        .url()
        .meta({
          description: 'The endpoint is where the webhook request will be sent.',
          examples: ['https://example.com/webhook'],
        }),
      resource: z
        .string()
        .meta({
          description: 'Resource identifier for the top folder this webhook is associated with',
          examples: ['/uploads-folder'],
        })
        .exactOptional(),
      responseVersion: z
        .enum(['v1', 'v2'])
        .meta({
          description:
            'What version of webhook request should be sent to the endpoint URL when messages are sent',
          examples: ['v2'],
        })
        .exactOptional(),
      triggers: WebhookTriggersSchema.exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ activityId: z.string() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      include: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      endpointUrl: z
        .url()
        .meta({
          description: 'New endpoint URL to use for the webhook configuration',
          examples: ['https://example.com/new-endpoint'],
        })
        .exactOptional(),
      resource: z
        .string()
        .meta({
          description: 'Resource identifier of the top folder watched by this webhook.',
          examples: ['/newfolder'],
        })
        .exactOptional(),
      responseVersion: z
        .enum(['v2', 'v1'])
        .meta({
          description: 'Version of the webhooks message to send to the endpoint',
          examples: ['v1'],
        })
        .exactOptional(),
      triggers: WebhookTriggersSchema.exactOptional(),
    }),
  )
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
