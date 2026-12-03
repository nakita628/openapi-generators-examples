import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebhookSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1IntegrationsWebhooks: t.procedure
    .input(z.object({ teamId: z.string().exactOptional() }))
    .output(
      z.array(WebhookSchema).meta({ description: 'An Array of webhooks for the given account' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsWebhooks: t.procedure
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        name: z.string().meta({ description: 'A name to assign to the webhook' }),
        url: z.string().meta({ description: 'The URL ZEIT will post to when events happen' }),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IntegrationsWebhooksId: t.procedure
    .input(z.object({ teamId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
