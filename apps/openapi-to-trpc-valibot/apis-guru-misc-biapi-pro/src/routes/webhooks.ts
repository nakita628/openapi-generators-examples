import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AuthProviderSchema, WebhookLogSchema, WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        webhooks: v.array(WebhookSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooks: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksAuth: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        authproviders: v.array(AuthProviderSchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAuth: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksAuth: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksAuthIdAuth: t.procedure
    .input(v.object({ id_auth: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAuthIdAuth: t.procedure
    .input(v.object({ id_auth: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksAuthIdAuth: t.procedure
    .input(v.object({ id_auth: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }))
    .output(AuthProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhook: t.procedure
    .input(
      v.object({ id_webhook: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhook: t.procedure
    .input(
      v.object({ id_webhook: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhook: t.procedure
    .input(
      v.object({ id_webhook: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookAddToData: t.procedure
    .input(
      v.object({ id_webhook: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        webhooks: v.array(WebhookSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhookAddToData: t.procedure
    .input(
      v.object({ id_webhook: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhookAddToData: t.procedure
    .input(
      v.object({ id_webhook: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookAddToDataKey: t.procedure
    .input(
      v.object({
        id_webhook: v.pipe(v.number(), v.integer()),
        key: v.string(),
        expand: v.optional(v.string()),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIdWebhookAddToDataKey: t.procedure
    .input(
      v.object({
        id_webhook: v.pipe(v.number(), v.integer()),
        key: v.string(),
        expand: v.optional(v.string()),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhookAddToDataKey: t.procedure
    .input(
      v.object({
        id_webhook: v.pipe(v.number(), v.integer()),
        key: v.string(),
        expand: v.optional(v.string()),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookLogs: t.procedure
    .input(
      v.object({
        id_webhook: v.pipe(v.number(), v.integer()),
        id_user: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
        webhooklogs: v.array(WebhookLogSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
