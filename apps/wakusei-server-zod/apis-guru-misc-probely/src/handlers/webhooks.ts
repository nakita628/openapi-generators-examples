import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(WebhookSchema).meta({ description: 'Webhook objects' }).exactOptional(),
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
  .input(z.object({ id: IdSchema }))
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
    z.object({
      id: IdSchema,
      api_version: WebhookApiVersionSchema.exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      check_cert: WebhookCheckCertSchema.exactOptional(),
      created: ChangedSchema.exactOptional(),
      created_by: ChangedBySchema.exactOptional(),
      name: NameSchema.exactOptional(),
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
  .input(z.object({ id: IdSchema }))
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
    z.object({
      id: IdSchema,
      api_version: WebhookApiVersionSchema.exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      check_cert: WebhookCheckCertSchema.exactOptional(),
      created: ChangedSchema.exactOptional(),
      created_by: ChangedBySchema.exactOptional(),
      name: NameSchema.exactOptional(),
      url: WebhookURLSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
