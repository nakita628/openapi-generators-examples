import { initTRPC, TRPCError } from '@trpc/server'
import { SupportAskRequestSchema, SupportAskResponseSchema } from '../components'

const t = initTRPC.create()

export const supportRouter = t.router({
  postSupportAsk: t.procedure
    .input(SupportAskRequestSchema)
    .output(SupportAskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
