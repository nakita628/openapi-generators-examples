import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagLogGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328TagLogGroupRouter = t.router({
  postXAmzTargetLogs20140328TagLogGroup: t.procedure
    .input(Schema.toStandardSchemaV1(TagLogGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
