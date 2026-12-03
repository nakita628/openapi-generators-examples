import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  GetServiceQuotaIncreaseRequestFromTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplate: t.procedure
      .input(Schema.toStandardSchemaV1(GetServiceQuotaIncreaseRequestFromTemplateRequestSchema))
      .output(Schema.toStandardSchemaV1(GetServiceQuotaIncreaseRequestFromTemplateResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
