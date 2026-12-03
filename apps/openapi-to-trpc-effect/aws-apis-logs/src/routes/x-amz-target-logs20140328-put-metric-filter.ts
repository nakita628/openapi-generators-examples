import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutMetricFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutMetricFilterRouter = t.router({
  postXAmzTargetLogs20140328PutMetricFilter: t.procedure
    .input(Schema.toStandardSchemaV1(PutMetricFilterRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
