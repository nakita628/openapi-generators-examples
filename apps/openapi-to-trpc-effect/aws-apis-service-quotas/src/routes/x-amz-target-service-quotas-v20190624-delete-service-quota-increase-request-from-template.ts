import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema,
  DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplateRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624DeleteServiceQuotaIncreaseRequestFromTemplate: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteServiceQuotaIncreaseRequestFromTemplateRequestSchema))
      .output(
        Schema.toStandardSchemaV1(DeleteServiceQuotaIncreaseRequestFromTemplateResponseSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
