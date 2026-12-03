import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IncomeVerificationCreateRequestSchema,
  IncomeVerificationCreateResponseSchema,
  IncomeVerificationDocumentsDownloadRequestSchema,
  IncomeVerificationPaystubsGetRequestSchema,
  IncomeVerificationPaystubsGetResponseSchema,
  IncomeVerificationPrecheckRequestSchema,
  IncomeVerificationPrecheckResponseSchema,
  IncomeVerificationTaxformsGetRequestSchema,
  IncomeVerificationTaxformsGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const incomeRouter = t.router({
  postIncomeVerificationCreate: t.procedure
    .input(Schema.toStandardSchemaV1(IncomeVerificationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(IncomeVerificationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncomeVerificationDocumentsDownload: t.procedure
    .input(Schema.toStandardSchemaV1(IncomeVerificationDocumentsDownloadRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncomeVerificationPaystubsGet: t.procedure
    .input(Schema.toStandardSchemaV1(IncomeVerificationPaystubsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(IncomeVerificationPaystubsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncomeVerificationPrecheck: t.procedure
    .input(Schema.toStandardSchemaV1(IncomeVerificationPrecheckRequestSchema))
    .output(Schema.toStandardSchemaV1(IncomeVerificationPrecheckResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIncomeVerificationTaxformsGet: t.procedure
    .input(Schema.toStandardSchemaV1(IncomeVerificationTaxformsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(IncomeVerificationTaxformsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
