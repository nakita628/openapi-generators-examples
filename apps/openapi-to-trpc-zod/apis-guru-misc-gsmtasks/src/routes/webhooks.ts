import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginatedWebhookListSchema,
  VersionEnumSchema,
  WebhookSchema,
  WebhookStateEnumSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        document_events: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        review_events: z.string().exactOptional(),
        search: z.string().exactOptional(),
        signature_events: z.string().exactOptional(),
        state: z.enum(['inactive', 'active', 'disabled']).exactOptional(),
        task_events: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .output(PaginatedWebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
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
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdActive: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdInactive: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
