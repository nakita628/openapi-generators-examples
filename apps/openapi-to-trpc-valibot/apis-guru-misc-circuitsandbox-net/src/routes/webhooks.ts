import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IncomingWebhookSchema, WebHookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooks: t.procedure.output(WebHookSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWebhooks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooksIncomingCreateConversationId: t.procedure
    .input(
      v.object({
        conversationId: v.pipe(v.string(), v.maxCodePoints(2048)),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        userId: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    )
    .output(IncomingWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIncomingUserUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.maxCodePoints(2048)),
        pagesize: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 25),
        searchpointer: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      }),
    )
    .output(v.array(IncomingWebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIncomingWebhookId: t.procedure
    .input(v.object({ webhookId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIncomingWebhookId: t.procedure
    .input(v.object({ webhookId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksPresence: t.procedure.output(WebHookSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putWebhooksPresenceId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(WebHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(WebHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(WebHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
