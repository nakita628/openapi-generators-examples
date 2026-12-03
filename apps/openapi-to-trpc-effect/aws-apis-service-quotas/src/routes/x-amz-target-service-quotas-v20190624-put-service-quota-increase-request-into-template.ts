import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema,
  PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplateRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624PutServiceQuotaIncreaseRequestIntoTemplate: t.procedure
      .input(Schema.toStandardSchemaV1(PutServiceQuotaIncreaseRequestIntoTemplateRequestSchema))
      .output(Schema.toStandardSchemaV1(PutServiceQuotaIncreaseRequestIntoTemplateResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
