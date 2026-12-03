import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebhookEventWithCursorSchema, WebhookWithCursorSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        ownerId: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(WebhookWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      z.object({
        ownerId: z
          .string()
          .meta({
            description:
              'The ID of the owner (team or personal user) whose resources should be returned',
          }),
        url: z.string(),
        name: z.string(),
        enabled: z.boolean(),
        eventFilter: z
          .array(
            z.lazy(
              () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
            ),
          )
          .meta({
            description:
              'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          }),
      }),
    )
    .output(
      z.object({
        id: Paths1webhooks1WebhookIdParameters0Schema,
        url: z.string(),
        name: z.string(),
        secret: z.string(),
        enabled: z.boolean(),
        eventFilter: z.lazy(
          () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    )
    .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
        name: z.string().exactOptional(),
        url: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        eventFilter: z
          .lazy(
            () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
          )
          .exactOptional(),
      }),
    )
    .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdEvents: t.procedure
    .input(
      z.object({
        sentBefore: z.iso.datetime({ offset: true }).exactOptional(),
        sentAfter: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(z.array(WebhookEventWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
