import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopCalculationExecutionRequestSchema,
  StopCalculationExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaStopCalculationExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaStopCalculationExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StopCalculationExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(StopCalculationExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
