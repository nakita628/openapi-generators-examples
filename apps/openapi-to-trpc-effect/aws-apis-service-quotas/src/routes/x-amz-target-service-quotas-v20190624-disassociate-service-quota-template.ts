import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateServiceQuotaTemplateRequestSchema,
  DisassociateServiceQuotaTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplateRouter = t.router({
  postXAmzTargetServiceQuotasV20190624DisassociateServiceQuotaTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateServiceQuotaTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateServiceQuotaTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
