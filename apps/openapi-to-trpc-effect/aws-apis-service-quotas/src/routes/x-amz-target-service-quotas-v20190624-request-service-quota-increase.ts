import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RequestServiceQuotaIncreaseRequestSchema,
  RequestServiceQuotaIncreaseResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624RequestServiceQuotaIncreaseRouter = t.router({
  postXAmzTargetServiceQuotasV20190624RequestServiceQuotaIncrease: t.procedure
    .input(Schema.toStandardSchemaV1(RequestServiceQuotaIncreaseRequestSchema))
    .output(Schema.toStandardSchemaV1(RequestServiceQuotaIncreaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
