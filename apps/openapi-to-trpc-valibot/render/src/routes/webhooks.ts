import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebhookEventWithCursorSchema, WebhookWithCursorSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
        ownerId: v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(WebhookWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      v.object({
        ownerId: v.pipe(
          v.string(),
          v.description(
            'The ID of the owner (team or personal user) whose resources should be returned',
          ),
        ),
        url: v.string(),
        name: v.string(),
        enabled: v.boolean(),
        eventFilter: v.pipe(
          v.array(
            v.lazy(
              () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
            ),
          ),
          v.description(
            'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: Paths1webhooks1WebhookIdParameters0Schema,
        url: v.string(),
        name: v.string(),
        secret: v.string(),
        enabled: v.boolean(),
        eventFilter: v.lazy(
          () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.pipe(
          v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
        ),
      }),
    )
    .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.pipe(
          v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.pipe(
          v.pipe(v.string(), v.regex(/^whk-[0-9a-z]{20}$/)),
          v.metadata({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
        ),
        name: v.optional(v.string()),
        url: v.optional(v.string()),
        enabled: v.optional(v.boolean()),
        eventFilter: v.optional(
          v.lazy(
            () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
          ),
        ),
      }),
    )
    .output(Paths1webhooksPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdEvents: t.procedure
    .input(
      v.object({
        sentBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sentAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Defaults to 20'),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(v.array(WebhookEventWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
