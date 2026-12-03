import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEdgePackagingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEdgePackagingJobRouter = t.router({
  postXAmzTargetSageMakerCreateEdgePackagingJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEdgePackagingJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
