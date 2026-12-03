import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListConnectionsRequestSchema, ListConnectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListConnectionsRouter = t.router({
  postXAmzTargetAWSEventsListConnections: t.procedure
    .input(Schema.toStandardSchemaV1(ListConnectionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListConnectionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
