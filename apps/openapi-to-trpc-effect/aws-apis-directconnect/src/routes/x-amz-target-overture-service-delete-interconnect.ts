import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteInterconnectRequestSchema, DeleteInterconnectResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteInterconnectRouter = t.router({
  postXAmzTargetOvertureServiceDeleteInterconnect: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteInterconnectRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteInterconnectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
