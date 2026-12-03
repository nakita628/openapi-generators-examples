import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        conversationId: z.string().max(2048),
        name: z.string().max(2048).exactOptional(),
        userId: z.string().max(2048).exactOptional(),
        description: z.string().max(2048).exactOptional(),
      }),
    )
    .output(IncomingWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksIncomingUserUserId: t.procedure
    .input(
      z.object({
        userId: z.string().max(2048),
        pagesize: z.number().min(1).max(100).default(25).exactOptional(),
        searchpointer: z.string().max(2048).exactOptional(),
      }),
    )
    .output(z.array(IncomingWebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksIncomingWebhookId: t.procedure
    .input(z.object({ webhookId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksIncomingWebhookId: t.procedure
    .input(z.object({ webhookId: z.string().max(2048) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksPresence: t.procedure.output(WebHookSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putWebhooksPresenceId: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(WebHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(WebHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(WebHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure.input(z.object({ id: z.string().max(2048) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
