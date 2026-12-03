import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAssociationForServiceQuotaTemplateRequestSchema,
  GetAssociationForServiceQuotaTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplateRouter = t.router(
  {
    postXAmzTargetServiceQuotasV20190624GetAssociationForServiceQuotaTemplate: t.procedure
      .input(GetAssociationForServiceQuotaTemplateRequestSchema)
      .output(GetAssociationForServiceQuotaTemplateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
