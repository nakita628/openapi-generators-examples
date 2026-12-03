import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'include?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      endpointUrl: type('string.url').describe(
        'The endpoint is where the webhook request will be sent.',
      ),
      'resource?': type('string').describe(
        'Resource identifier for the top folder this webhook is associated with',
      ),
      'responseVersion?': type("'v1' | 'v2'").describe(
        'What version of webhook request should be sent to the endpoint URL when messages are sent',
      ),
      'triggers?': WebhookTriggersSchema,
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
  .input(type({ id: type('string') }))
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
  .input(type({ activityId: type('string') }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endpointUrl?': type('string.url').describe(
        'New endpoint URL to use for the webhook configuration',
      ),
      'resource?': type('string').describe(
        'Resource identifier of the top folder watched by this webhook.',
      ),
      'responseVersion?': type("'v2' | 'v1'").describe(
        'Version of the webhooks message to send to the endpoint',
      ),
      'triggers?': WebhookTriggersSchema,
    }),
  )
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
