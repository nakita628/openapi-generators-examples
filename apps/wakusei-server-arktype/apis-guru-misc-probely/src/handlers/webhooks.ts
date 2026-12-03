import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChangedBySchema,
  ChangedSchema,
  IdSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  WebhookApiVersionSchema,
  WebhookCheckCertSchema,
  WebhookSchema,
  WebhookURLSchema,
} from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks/',
    tags: ['Events'],
    summary: 'List account webhooks',
    successDescription: 'Webhook list',
  })
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(WebhookSchema).array().describe('Webhook objects'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks/',
    tags: ['Events'],
    summary: 'Create new account webhook',
    successStatus: 201,
    successDescription: 'Webhooks',
  })
  .input(WebhookSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksId = os
  .route({
    method: 'GET',
    path: '/webhooks/{id}/',
    tags: ['Events'],
    summary: 'Retrieve account webhook',
    successDescription: 'Webhooks',
  })
  .input(type({ id: IdSchema }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksId = os
  .route({
    method: 'PUT',
    path: '/webhooks/{id}/',
    tags: ['Events'],
    summary: 'Update account webhook',
    successDescription: 'Webhooks',
  })
  .input(
    type({
      id: IdSchema,
      'api_version?': WebhookApiVersionSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'check_cert?': WebhookCheckCertSchema,
      'created?': ChangedSchema,
      'created_by?': ChangedBySchema,
      'name?': NameSchema,
      url: WebhookURLSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id}/',
    tags: ['Events'],
    summary: 'Delete account webhook',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhooksId = os
  .route({
    method: 'PATCH',
    path: '/webhooks/{id}/',
    tags: ['Events'],
    summary: 'Partial update account webhook',
    successDescription: 'Webhooks',
  })
  .input(
    type({
      id: IdSchema,
      'api_version?': WebhookApiVersionSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'check_cert?': WebhookCheckCertSchema,
      'created?': ChangedSchema,
      'created_by?': ChangedBySchema,
      'name?': NameSchema,
      url: WebhookURLSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
