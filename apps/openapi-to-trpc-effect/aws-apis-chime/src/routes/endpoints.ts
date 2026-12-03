import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMessagingSessionEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const endpointsRouter = t.router({
  getEndpointsMessagingSession: t.procedure
    .output(Schema.toStandardSchemaV1(GetMessagingSessionEndpointResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
