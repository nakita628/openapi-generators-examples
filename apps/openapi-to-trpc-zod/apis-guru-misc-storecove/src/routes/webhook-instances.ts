import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebhookInstanceSchema } from '../components'

const t = initTRPC.create()

export const webhookInstancesRouter = t.router({
  getWebhookInstances: t.procedure.output(WebhookInstanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWebhookInstancesGuid: t.procedure.input(z.object({ guid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
