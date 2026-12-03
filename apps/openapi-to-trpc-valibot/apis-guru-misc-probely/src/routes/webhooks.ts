import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          count: PaginationCountSchema,
          length: PaginationLengthSchema,
          page: PaginationPageSchema,
          page_total: PaginationPageTotalSchema,
          results: v.pipe(v.array(WebhookSchema), v.description('Webhook objects')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(WebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(v.object({ id: IdSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(
      v.object({
        id: IdSchema,
        api_version: v.optional(WebhookApiVersionSchema),
        changed: v.optional(ChangedSchema),
        changed_by: v.optional(ChangedBySchema),
        check_cert: v.optional(WebhookCheckCertSchema),
        created: v.optional(ChangedSchema),
        created_by: v.optional(ChangedBySchema),
        name: v.optional(NameSchema),
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWebhooksId: t.procedure
    .input(
      v.object({
        id: IdSchema,
        api_version: v.optional(WebhookApiVersionSchema),
        changed: v.optional(ChangedSchema),
        changed_by: v.optional(ChangedBySchema),
        check_cert: v.optional(WebhookCheckCertSchema),
        created: v.optional(ChangedSchema),
        created_by: v.optional(ChangedBySchema),
        name: v.optional(NameSchema),
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
