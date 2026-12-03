import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AuthProviderSchema, WebhookLogSchema, WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        webhooks: z.array(WebhookSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooks: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksAuth: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        authproviders: z.array(AuthProviderSchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAuth: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksAuth: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksAuthIdAuth: t.procedure
    .input(z.object({ id_auth: z.int(), expand: z.string().exactOptional() }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAuthIdAuth: t.procedure
    .input(z.object({ id_auth: z.int(), expand: z.string().exactOptional() }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksAuthIdAuth: t.procedure
    .input(z.object({ id_auth: z.int(), expand: z.string().exactOptional() }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhook: t.procedure
    .input(z.object({ id_webhook: z.int(), expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhook: t.procedure
    .input(z.object({ id_webhook: z.int(), expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhook: t.procedure
    .input(z.object({ id_webhook: z.int(), expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookAddToData: t.procedure
    .input(z.object({ id_webhook: z.int(), expand: z.string().exactOptional() }))
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        webhooks: z.array(WebhookSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhookAddToData: t.procedure
    .input(z.object({ id_webhook: z.int(), expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhookAddToData: t.procedure
    .input(z.object({ id_webhook: z.int(), expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookAddToDataKey: t.procedure
    .input(z.object({ id_webhook: z.int(), key: z.string(), expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhookAddToDataKey: t.procedure
    .input(z.object({ id_webhook: z.int(), key: z.string(), expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhookAddToDataKey: t.procedure
    .input(z.object({ id_webhook: z.int(), key: z.string(), expand: z.string().exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookLogs: t.procedure
    .input(
      z.object({
        id_webhook: z.int(),
        id_user: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
        webhooklogs: z.array(WebhookLogSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
