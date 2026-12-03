import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateServiceQuotaTemplateRequestSchema,
  AssociateServiceQuotaTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplateRouter = t.router({
  postXAmzTargetServiceQuotasV20190624AssociateServiceQuotaTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateServiceQuotaTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateServiceQuotaTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
