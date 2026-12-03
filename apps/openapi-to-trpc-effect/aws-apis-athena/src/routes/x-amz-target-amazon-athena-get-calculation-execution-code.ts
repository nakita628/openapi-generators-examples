import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetCalculationExecutionCodeRequestSchema,
  GetCalculationExecutionCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCalculationExecutionCodeRouter = t.router({
  postXAmzTargetAmazonAthenaGetCalculationExecutionCode: t.procedure
    .input(Schema.toStandardSchemaV1(GetCalculationExecutionCodeRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCalculationExecutionCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
