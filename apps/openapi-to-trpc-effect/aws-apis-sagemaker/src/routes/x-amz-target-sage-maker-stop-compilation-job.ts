import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopCompilationJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopCompilationJobRouter = t.router({
  postXAmzTargetSageMakerStopCompilationJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopCompilationJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
