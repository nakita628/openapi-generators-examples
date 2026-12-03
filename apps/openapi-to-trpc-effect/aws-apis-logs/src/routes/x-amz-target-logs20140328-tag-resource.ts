import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328TagResourceRouter = t.router({
  postXAmzTargetLogs20140328TagResource: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
