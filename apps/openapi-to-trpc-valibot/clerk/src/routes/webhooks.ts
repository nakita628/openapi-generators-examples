import { initTRPC, TRPCError } from '@trpc/server'
import { SvixURLSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooksSvix: t.procedure.output(SvixURLSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWebhooksSvix: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooksSvixUrl: t.procedure.output(SvixURLSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
