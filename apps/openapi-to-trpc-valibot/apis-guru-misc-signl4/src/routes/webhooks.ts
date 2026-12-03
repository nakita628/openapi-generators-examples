import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebhookBaseInfoSchema, WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(v.partial(v.object({ teamId: v.string() })))
    .output(v.array(WebhookInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(WebhookBaseInfoSchema)
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.string(),
        externalAddress: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
        teamId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(WebhookInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(v.object({ webhookId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooksWebhookIdDisable: t.procedure
    .input(v.object({ webhookId: v.string() }))
    .output(WebhookInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdEnable: t.procedure
    .input(v.object({ webhookId: v.string() }))
    .output(WebhookInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
