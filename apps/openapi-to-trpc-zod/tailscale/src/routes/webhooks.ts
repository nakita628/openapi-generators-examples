import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriptionsSchema, WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksEndpointId: t.procedure
    .input(z.object({ endpointId: z.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksEndpointId: t.procedure.input(z.object({ endpointId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWebhooksEndpointId: t.procedure
    .input(z.object({ endpointId: z.string(), subscriptions: SubscriptionsSchema.exactOptional() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksEndpointIdTest: t.procedure
    .input(z.object({ endpointId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksEndpointIdRotate: t.procedure
    .input(z.object({ endpointId: z.string() }))
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
