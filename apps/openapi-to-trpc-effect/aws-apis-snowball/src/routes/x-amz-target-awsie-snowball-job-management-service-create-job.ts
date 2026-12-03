import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateJobRequestSchema, CreateJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateJobRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
