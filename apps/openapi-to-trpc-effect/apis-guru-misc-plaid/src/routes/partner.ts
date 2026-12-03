import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PartnerCustomerCreateRequestSchema,
  PartnerCustomerCreateResponseSchema,
  PartnerCustomerEnableRequestSchema,
  PartnerCustomerEnableResponseSchema,
  PartnerCustomerGetRequestSchema,
  PartnerCustomerGetResponseSchema,
  PartnerCustomerOAuthInstitutionsGetRequestSchema,
  PartnerCustomerOAuthInstitutionsGetResponseSchema,
  PartnerCustomerRemoveRequestSchema,
  PartnerCustomerRemoveResponseSchema,
} from '../components'

const t = initTRPC.create()

export const partnerRouter = t.router({
  postPartnerCustomerCreate: t.procedure
    .input(Schema.toStandardSchemaV1(PartnerCustomerCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PartnerCustomerCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerCustomerEnable: t.procedure
    .input(Schema.toStandardSchemaV1(PartnerCustomerEnableRequestSchema))
    .output(Schema.toStandardSchemaV1(PartnerCustomerEnableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerCustomerGet: t.procedure
    .input(Schema.toStandardSchemaV1(PartnerCustomerGetRequestSchema))
    .output(Schema.toStandardSchemaV1(PartnerCustomerGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerCustomerOauthInstitutionsGet: t.procedure
    .input(Schema.toStandardSchemaV1(PartnerCustomerOAuthInstitutionsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(PartnerCustomerOAuthInstitutionsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerCustomerRemove: t.procedure
    .input(Schema.toStandardSchemaV1(PartnerCustomerRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(PartnerCustomerRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
