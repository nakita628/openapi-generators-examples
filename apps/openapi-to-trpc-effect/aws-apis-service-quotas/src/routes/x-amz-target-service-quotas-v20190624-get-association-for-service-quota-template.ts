import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAssociationForServiceQuotaTemplateRequestSchema,
  GetAssociationForServiceQuotaTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateRouter = t.router(
  {
    postXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplate: t.procedure
      .input(Schema.toStandardSchemaV1(GetAssociationForServiceQuotaTemplateRequestSchema))
      .output(Schema.toStandardSchemaV1(GetAssociationForServiceQuotaTemplateResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
