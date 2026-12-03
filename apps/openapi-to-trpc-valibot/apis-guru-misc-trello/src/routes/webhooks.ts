import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooks: t.procedure
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        active: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(
          v.pipe(v.string(), v.description('id of the model that should be hooked')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooks: t.procedure
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        active: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(
          v.pipe(v.string(), v.description('id of the model that should be hooked')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhook: t.procedure
    .input(v.object({ idWebhook: v.string(), key: v.string(), token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhook: t.procedure
    .input(
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        active: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(
          v.pipe(v.string(), v.description('id of the model that should be hooked')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhook: t.procedure
    .input(v.object({ idWebhook: v.string(), key: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookActive: t.procedure
    .input(
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookCallbackURL: t.procedure
    .input(
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookDescription: t.procedure
    .input(
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookIdModel: t.procedure
    .input(
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('id of the model to be monitored'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookField: t.procedure
    .input(
      v.object({ idWebhook: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
