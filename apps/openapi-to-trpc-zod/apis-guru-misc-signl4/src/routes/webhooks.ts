import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebhookBaseInfoSchema, WebhookInfoSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(z.array(WebhookInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(WebhookBaseInfoSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(z.object({ webhookId: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z.string(),
        externalAddress: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        teamId: z.string().nullable().exactOptional(),
      }),
    )
    .output(WebhookInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(z.object({ webhookId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooksWebhookIdDisable: t.procedure
    .input(z.object({ webhookId: z.string() }))
    .output(WebhookInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdEnable: t.procedure
    .input(z.object({ webhookId: z.string() }))
    .output(WebhookInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
