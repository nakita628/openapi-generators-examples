import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCalculationExecutionRequestSchema,
  GetCalculationExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCalculationExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaGetCalculationExecution: t.procedure
    .input(Schema.toStandardSchemaV1(GetCalculationExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCalculationExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
