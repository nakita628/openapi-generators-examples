import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendCommandRequestSchema, SendCommandResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetQLDBSessionSendCommandRouter = t.router({
  postXAmzTargetQLDBSessionSendCommand: t.procedure
    .input(Schema.toStandardSchemaV1(SendCommandRequestSchema))
    .output(Schema.toStandardSchemaV1(SendCommandResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
