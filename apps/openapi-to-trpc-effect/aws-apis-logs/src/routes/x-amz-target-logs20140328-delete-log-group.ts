import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLogGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteLogGroupRouter = t.router({
  postXAmzTargetLogs20140328DeleteLogGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLogGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
