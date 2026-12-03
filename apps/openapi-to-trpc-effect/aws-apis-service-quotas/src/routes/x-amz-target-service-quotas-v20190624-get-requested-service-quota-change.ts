import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRequestedServiceQuotaChangeRequestSchema,
  GetRequestedServiceQuotaChangeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChangeRouter = t.router({
  postXAmzTargetServiceQuotasV20190624GetRequestedServiceQuotaChange: t.procedure
    .input(Schema.toStandardSchemaV1(GetRequestedServiceQuotaChangeRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRequestedServiceQuotaChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
