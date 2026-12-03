import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAWSDefaultServiceQuotaRequestSchema,
  GetAWSDefaultServiceQuotaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuotaRouter = t.router({
  postXAmzTargetServiceQuotasV20190624GetAWSDefaultServiceQuota: t.procedure
    .input(Schema.toStandardSchemaV1(GetAWSDefaultServiceQuotaRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAWSDefaultServiceQuotaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
