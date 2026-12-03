import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLogStreamRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteLogStreamRouter = t.router({
  postXAmzTargetLogs20140328DeleteLogStream: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLogStreamRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
