import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PortainerWebhookSchema, WebhooksWebhookCreatePayloadSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(v.partial(v.object({ filters: v.string() })))
    .output(v.array(PortainerWebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(WebhooksWebhookCreatePayloadSchema)
    .output(PortainerWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        RegistryID: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PortainerWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
