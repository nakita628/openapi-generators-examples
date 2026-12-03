import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  GetServiceQuotaIncreaseRequestFromTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplateRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624GetServiceQuotaIncreaseRequestFromTemplate: t.procedure
      .input(GetServiceQuotaIncreaseRequestFromTemplateRequestSchema)
      .output(GetServiceQuotaIncreaseRequestFromTemplateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
