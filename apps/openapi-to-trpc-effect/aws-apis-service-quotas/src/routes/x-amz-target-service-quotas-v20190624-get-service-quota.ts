import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetServiceQuotaRequestSchema, GetServiceQuotaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetServiceQuotaRouter = t.router({
  postXAmzTargetServiceQuotasV20190624GetServiceQuota: t.procedure
    .input(Schema.toStandardSchemaV1(GetServiceQuotaRequestSchema))
    .output(Schema.toStandardSchemaV1(GetServiceQuotaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
