import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCalculationExecutionStatusRequestSchema,
  GetCalculationExecutionStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCalculationExecutionStatusRouter = t.router({
  postXAmzTargetAmazonAthenaGetCalculationExecutionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetCalculationExecutionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCalculationExecutionStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
