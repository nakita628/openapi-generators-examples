import { initTRPC, TRPCError } from '@trpc/server'
import { GetMessagingSessionEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const endpointsRouter = t.router({
  getEndpointsMessagingSession: t.procedure
    .output(GetMessagingSessionEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
