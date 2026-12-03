import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(WebhookSchema), v.description('Webhook objects')),
      }),
    ),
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
  .input(v.object({ id: IdSchema }))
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
    v.object({
      id: IdSchema,
      api_version: v.optional(WebhookApiVersionSchema),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      check_cert: v.optional(WebhookCheckCertSchema),
      created: v.optional(ChangedSchema),
      created_by: v.optional(ChangedBySchema),
      name: v.optional(NameSchema),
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
  .input(v.object({ id: IdSchema }))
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
    v.object({
      id: IdSchema,
      api_version: v.optional(WebhookApiVersionSchema),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      check_cert: v.optional(WebhookCheckCertSchema),
      created: v.optional(ChangedSchema),
      created_by: v.optional(ChangedBySchema),
      name: v.optional(NameSchema),
      url: WebhookURLSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
