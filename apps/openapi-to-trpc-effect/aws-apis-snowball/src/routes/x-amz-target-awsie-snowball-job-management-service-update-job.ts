import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateJobRequestSchema, UpdateJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceUpdateJobRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateJob: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateJobRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
