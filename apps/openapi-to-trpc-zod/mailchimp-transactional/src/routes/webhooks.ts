import { initTRPC, TRPCError } from '@trpc/server'
import {
  WebhookSchema,
  WebhooksAddRequestSchema,
  WebhooksDeleteRequestSchema,
  WebhooksInfoRequestSchema,
  WebhooksListRequestSchema,
  WebhooksListResponseSchema,
  WebhooksUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooksList: t.procedure
    .input(WebhooksListRequestSchema)
    .output(WebhooksListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAdd: t.procedure
    .input(WebhooksAddRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksInfo: t.procedure
    .input(WebhooksInfoRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksUpdate: t.procedure
    .input(WebhooksUpdateRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksDelete: t.procedure
    .input(WebhooksDeleteRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
