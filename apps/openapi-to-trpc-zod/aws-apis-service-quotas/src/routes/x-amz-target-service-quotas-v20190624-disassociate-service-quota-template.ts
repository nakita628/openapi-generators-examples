import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateServiceQuotaTemplateRequestSchema,
  DisassociateServiceQuotaTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateRouter = t.router({
  postXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplate: t.procedure
    .input(DisassociateServiceQuotaTemplateRequestSchema)
    .output(DisassociateServiceQuotaTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
