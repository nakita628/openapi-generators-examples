import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  WebhookSchema,
  WebhooksCreatePayloadSchema,
  WebhooksListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      v.object({
        events: v.optional(v.string()),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
      }),
    )
    .output(WebhooksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(WebhooksCreatePayloadSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: v.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(v.object({ webhookId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
