import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TrelloIDSchema, WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooks: t.procedure
    .input(
      v.object({
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
        callbackURL: v.pipe(v.string(), v.url()),
        idModel: TrelloIDSchema,
        active: v.optional(v.boolean()),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
        callbackURL: v.optional(v.pipe(v.string(), v.url())),
        idModel: v.optional(TrelloIDSchema),
        active: v.optional(v.boolean()),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure.input(v.object({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWebhooksIdField: t.procedure
    .input(
      v.object({
        id: TrelloIDSchema,
        field: v.picklist([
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
