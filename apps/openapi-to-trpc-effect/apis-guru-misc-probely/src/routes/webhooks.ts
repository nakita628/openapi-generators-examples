import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChangedBySchema,
  ChangedSchema,
  IdSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  WebhookApiVersionSchema,
  WebhookCheckCertSchema,
  WebhookSchema,
  WebhookURLSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(WebhookSchema).annotate({ description: 'Webhook objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          api_version: Schema.optionalKey(WebhookApiVersionSchema),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          check_cert: Schema.optionalKey(WebhookCheckCertSchema),
          created: Schema.optionalKey(ChangedSchema),
          created_by: Schema.optionalKey(ChangedBySchema),
          name: Schema.optionalKey(NameSchema),
          url: WebhookURLSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          api_version: Schema.optionalKey(WebhookApiVersionSchema),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          check_cert: Schema.optionalKey(WebhookCheckCertSchema),
          created: Schema.optionalKey(ChangedSchema),
          created_by: Schema.optionalKey(ChangedBySchema),
          name: Schema.optionalKey(NameSchema),
          url: WebhookURLSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
