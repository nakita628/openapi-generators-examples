import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelJobRequestSchema, CancelJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCancelJobRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCancelJob: t.procedure
    .input(Schema.toStandardSchemaV1(CancelJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
