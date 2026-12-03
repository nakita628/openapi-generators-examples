import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateServiceQuotaTemplateRequestSchema,
  AssociateServiceQuotaTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateRouter = t.router({
  postXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplate: t.procedure
    .input(AssociateServiceQuotaTemplateRequestSchema)
    .output(AssociateServiceQuotaTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
