import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(PartnerCustomerCreateRequestSchema)
    .output(PartnerCustomerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerCustomerGet: t.procedure
    .input(PartnerCustomerGetRequestSchema)
    .output(PartnerCustomerGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerCustomerEnable: t.procedure
    .input(PartnerCustomerEnableRequestSchema)
    .output(PartnerCustomerEnableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerCustomerRemove: t.procedure
    .input(PartnerCustomerRemoveRequestSchema)
    .output(PartnerCustomerRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartnerCustomerOauthInstitutionsGet: t.procedure
    .input(PartnerCustomerOAuthInstitutionsGetRequestSchema)
    .output(PartnerCustomerOAuthInstitutionsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
