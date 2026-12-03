import { initTRPC, TRPCError } from '@trpc/server'
import { SupportRequestInputSchema } from '../components'

const t = initTRPC.create()

export const supportRequestsRouter = t.router({
  postSupportRequests: t.procedure.input(SupportRequestInputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
