import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TrelloIDSchema, WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooks: t.procedure
    .input(
      z.object({
        description: z.string().min(0).max(16384).exactOptional(),
        callbackURL: z.url(),
        idModel: TrelloIDSchema,
        active: z.boolean().exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        description: z.string().min(0).max(16384).exactOptional(),
        callbackURL: z.url().exactOptional(),
        idModel: TrelloIDSchema.exactOptional(),
        active: z.boolean().exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure.input(z.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWebhooksIdField: t.procedure
    .input(
      z.object({
        id: TrelloIDSchema,
        field: z.enum([
          'active',
          'callbackURL',
          'description',
          'idModel',
          'consecutiveFailures',
          'firstConsecutiveFailDate',
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
