import { os } from '@orpc/server'
import {
  WebhookSchema,
  WebhooksAddRequestSchema,
  WebhooksDeleteRequestSchema,
  WebhooksInfoRequestSchema,
  WebhooksListRequestSchema,
  WebhooksListResponseSchema,
  WebhooksUpdateRequestSchema,
} from '../components'

export const postWebhooksList = os
  .route({
    method: 'POST',
    path: '/webhooks/list',
    tags: ['Webhooks'],
    summary: 'Get the list of all webhooks',
    description: 'Get the list of all webhooks defined for this account',
    successDescription: 'Success',
  })
  .input(WebhooksListRequestSchema)
  .output(WebhooksListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksAdd = os
  .route({
    method: 'POST',
    path: '/webhooks/add',
    tags: ['Webhooks'],
    summary: 'Add a new webhook',
    description: 'Create a new webhook to receive event notifications',
    successDescription: 'Success',
  })
  .input(WebhooksAddRequestSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksInfo = os
  .route({
    method: 'POST',
    path: '/webhooks/info',
    tags: ['Webhooks'],
    summary: 'Get webhook information',
    description: 'Get the data about an existing webhook',
    successDescription: 'Success',
  })
  .input(WebhooksInfoRequestSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksUpdate = os
  .route({
    method: 'POST',
    path: '/webhooks/update',
    tags: ['Webhooks'],
    summary: 'Update an existing webhook',
    description: 'Update the configuration of an existing webhook',
    successDescription: 'Success',
  })
  .input(WebhooksUpdateRequestSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksDelete = os
  .route({
    method: 'POST',
    path: '/webhooks/delete',
    tags: ['Webhooks'],
    summary: 'Delete an existing webhook',
    description: 'Remove a webhook from the account',
    successDescription: 'Success',
  })
  .input(WebhooksDeleteRequestSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
