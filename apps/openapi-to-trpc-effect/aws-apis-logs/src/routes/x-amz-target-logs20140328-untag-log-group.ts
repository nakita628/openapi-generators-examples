import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UntagLogGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328UntagLogGroupRouter = t.router({
  postXAmzTargetLogs20140328UntagLogGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UntagLogGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
