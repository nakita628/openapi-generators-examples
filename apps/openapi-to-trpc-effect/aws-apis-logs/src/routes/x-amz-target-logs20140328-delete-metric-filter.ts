import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteMetricFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteMetricFilterRouter = t.router({
  postXAmzTargetLogs20140328DeleteMetricFilter: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMetricFilterRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
