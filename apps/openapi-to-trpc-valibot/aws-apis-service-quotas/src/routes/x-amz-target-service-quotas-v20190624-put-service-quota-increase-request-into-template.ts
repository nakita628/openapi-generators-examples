import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplate: t.procedure
      .input(PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema)
      .output(PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
