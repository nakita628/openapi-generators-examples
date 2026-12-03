import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooks: t.procedure
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        active: z.string().meta({ description: ' true or false' }).exactOptional(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model that should be hooked' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooks: t.procedure
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        active: z.string().meta({ description: ' true or false' }).exactOptional(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model that should be hooked' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhook: t.procedure
    .input(z.object({ idWebhook: z.string(), key: z.string(), token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhook: t.procedure
    .input(
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        active: z.string().meta({ description: ' true or false' }).exactOptional(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model that should be hooked' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIdWebhook: t.procedure
    .input(z.object({ idWebhook: z.string(), key: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookActive: t.procedure
    .input(
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookCallbackURL: t.procedure
    .input(
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookDescription: t.procedure
    .input(
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksIdWebhookIdModel: t.procedure
    .input(
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'id of the model to be monitored' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIdWebhookField: t.procedure
    .input(
      z.object({ idWebhook: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
