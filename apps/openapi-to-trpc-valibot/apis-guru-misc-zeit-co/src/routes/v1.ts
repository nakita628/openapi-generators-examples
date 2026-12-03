import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebhookSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1IntegrationsWebhooks: t.procedure
    .input(v.partial(v.object({ teamId: v.string() })))
    .output(
      v.pipe(v.array(WebhookSchema), v.description('An Array of webhooks for the given account')),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsWebhooks: t.procedure
    .input(
      v.object({
        teamId: v.optional(v.string()),
        name: v.pipe(v.string(), v.description('A name to assign to the webhook')),
        url: v.pipe(v.string(), v.description('The URL ZEIT will post to when events happen')),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IntegrationsWebhooksId: t.procedure
    .input(v.partial(v.object({ teamId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
