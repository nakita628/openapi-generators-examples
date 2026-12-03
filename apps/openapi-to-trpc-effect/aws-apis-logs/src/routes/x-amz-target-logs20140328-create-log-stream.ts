import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLogStreamRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328CreateLogStreamRouter = t.router({
  postXAmzTargetLogs20140328CreateLogStream: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLogStreamRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
