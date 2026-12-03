import { os } from '@orpc/server'
import * as z from 'zod'
import { VersionEnumSchema, WebhookStateEnumSchema } from '../components'

export const getWebhooks = os
  .route({ method: 'GET', path: '/webhooks/', tags: ['webhooks'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      document_events: z.string().exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      review_events: z.string().exactOptional(),
      search: z.string().exactOptional(),
      signature_events: z.string().exactOptional(),
      state: z.enum(['inactive', 'active', 'disabled']).exactOptional(),
      task_events: z.string().exactOptional(),
      version: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({ method: 'POST', path: '/webhooks/', tags: ['webhooks'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      disable_message: z.string().meta({ readOnly: true }),
      disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      document_events: z.boolean().exactOptional(),
      failure_count: z.int().meta({ readOnly: true }),
      headers: z.record(z.string(), z.any()).exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      name: z.string().max(100),
      notification_emails: z.array(z.email().max(254)).exactOptional(),
      review_events: z.boolean().exactOptional(),
      shared_secret: z.string().max(40).exactOptional(),
      signature_events: z.boolean().exactOptional(),
      state: WebhookStateEnumSchema.meta({ readOnly: true }),
      target: z.url().max(200),
      task_events: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      version: VersionEnumSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksId = os
  .route({ method: 'GET', path: '/webhooks/{id}/', tags: ['webhooks'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksId = os
  .route({ method: 'PUT', path: '/webhooks/{id}/', tags: ['webhooks'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      disable_message: z.string().meta({ readOnly: true }),
      disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      document_events: z.boolean().exactOptional(),
      failure_count: z.int().meta({ readOnly: true }),
      headers: z.record(z.string(), z.any()).exactOptional(),
      name: z.string().max(100),
      notification_emails: z.array(z.email().max(254)).exactOptional(),
      review_events: z.boolean().exactOptional(),
      shared_secret: z.string().max(40).exactOptional(),
      signature_events: z.boolean().exactOptional(),
      state: WebhookStateEnumSchema.meta({ readOnly: true }),
      target: z.url().max(200),
      task_events: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      version: VersionEnumSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id}/',
    tags: ['webhooks'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhooksId = os
  .route({ method: 'PATCH', path: '/webhooks/{id}/', tags: ['webhooks'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      disable_message: z.string().meta({ readOnly: true }).exactOptional(),
      disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      document_events: z.boolean().exactOptional(),
      failure_count: z.int().meta({ readOnly: true }).exactOptional(),
      headers: z.record(z.string(), z.any()).exactOptional(),
      name: z.string().max(100).exactOptional(),
      notification_emails: z.array(z.email().max(254)).exactOptional(),
      review_events: z.boolean().exactOptional(),
      shared_secret: z.string().max(40).exactOptional(),
      signature_events: z.boolean().exactOptional(),
      state: WebhookStateEnumSchema.meta({ readOnly: true }).exactOptional(),
      target: z.url().max(200).exactOptional(),
      task_events: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      version: VersionEnumSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksIdActive = os
  .route({ method: 'POST', path: '/webhooks/{id}/active/', tags: ['webhooks'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      disable_message: z.string().meta({ readOnly: true }),
      disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      document_events: z.boolean().exactOptional(),
      failure_count: z.int().meta({ readOnly: true }),
      headers: z.record(z.string(), z.any()).exactOptional(),
      name: z.string().max(100),
      notification_emails: z.array(z.email().max(254)).exactOptional(),
      review_events: z.boolean().exactOptional(),
      shared_secret: z.string().max(40).exactOptional(),
      signature_events: z.boolean().exactOptional(),
      state: WebhookStateEnumSchema.meta({ readOnly: true }),
      target: z.url().max(200),
      task_events: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      version: VersionEnumSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksIdInactive = os
  .route({ method: 'POST', path: '/webhooks/{id}/inactive/', tags: ['webhooks'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      disable_message: z.string().meta({ readOnly: true }),
      disabled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      document_events: z.boolean().exactOptional(),
      failure_count: z.int().meta({ readOnly: true }),
      headers: z.record(z.string(), z.any()).exactOptional(),
      name: z.string().max(100),
      notification_emails: z.array(z.email().max(254)).exactOptional(),
      review_events: z.boolean().exactOptional(),
      shared_secret: z.string().max(40).exactOptional(),
      signature_events: z.boolean().exactOptional(),
      state: WebhookStateEnumSchema.meta({ readOnly: true }),
      target: z.url().max(200),
      task_events: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      version: VersionEnumSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
