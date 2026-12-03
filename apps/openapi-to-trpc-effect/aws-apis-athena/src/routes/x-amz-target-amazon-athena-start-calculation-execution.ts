import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartCalculationExecutionRequestSchema,
  StartCalculationExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaStartCalculationExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaStartCalculationExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartCalculationExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartCalculationExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
