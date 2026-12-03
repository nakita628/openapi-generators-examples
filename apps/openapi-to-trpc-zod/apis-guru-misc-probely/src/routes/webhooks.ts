import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(WebhookSchema).meta({ description: 'Webhook objects' }).exactOptional(),
      }),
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
    .input(z.object({ id: IdSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(
      z.object({
        id: IdSchema,
        api_version: WebhookApiVersionSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        check_cert: WebhookCheckCertSchema.exactOptional(),
        created: ChangedSchema.exactOptional(),
        created_by: ChangedBySchema.exactOptional(),
        name: NameSchema.exactOptional(),
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWebhooksId: t.procedure
    .input(
      z.object({
        id: IdSchema,
        api_version: WebhookApiVersionSchema.exactOptional(),
        changed: ChangedSchema.exactOptional(),
        changed_by: ChangedBySchema.exactOptional(),
        check_cert: WebhookCheckCertSchema.exactOptional(),
        created: ChangedSchema.exactOptional(),
        created_by: ChangedBySchema.exactOptional(),
        name: NameSchema.exactOptional(),
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
