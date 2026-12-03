import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AllocateConnectionOnInterconnectRequestSchema, ConnectionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocateConnectionOnInterconnectRouter = t.router({
  postXAmzTargetOvertureServiceAllocateConnectionOnInterconnect: t.procedure
    .input(Schema.toStandardSchemaV1(AllocateConnectionOnInterconnectRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
