import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteInferenceSchedulerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceScheduler: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteInferenceSchedulerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
