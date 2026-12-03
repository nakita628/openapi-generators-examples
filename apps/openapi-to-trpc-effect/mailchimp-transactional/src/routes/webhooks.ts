import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(WebhooksListRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhooksListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksAdd: t.procedure
    .input(Schema.toStandardSchemaV1(WebhooksAddRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksInfo: t.procedure
    .input(Schema.toStandardSchemaV1(WebhooksInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WebhooksUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksDelete: t.procedure
    .input(Schema.toStandardSchemaV1(WebhooksDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
