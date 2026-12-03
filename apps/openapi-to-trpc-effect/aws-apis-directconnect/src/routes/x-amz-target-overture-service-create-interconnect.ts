import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateInterconnectRequestSchema, InterconnectSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateInterconnectRouter = t.router({
  postXAmzTargetOvertureServiceCreateInterconnect: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInterconnectRequestSchema))
    .output(Schema.toStandardSchemaV1(InterconnectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
