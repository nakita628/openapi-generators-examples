import { initTRPC, TRPCError } from '@trpc/server'
import {
  PaymentInitiationConsentCreateRequestSchema,
  PaymentInitiationConsentCreateResponseSchema,
  PaymentInitiationConsentGetRequestSchema,
  PaymentInitiationConsentGetResponseSchema,
  PaymentInitiationConsentPaymentExecuteRequestSchema,
  PaymentInitiationConsentPaymentExecuteResponseSchema,
  PaymentInitiationConsentRevokeRequestSchema,
  PaymentInitiationConsentRevokeResponseSchema,
  PaymentInitiationPaymentCreateRequestSchema,
  PaymentInitiationPaymentCreateResponseSchema,
  PaymentInitiationPaymentGetRequestSchema,
  PaymentInitiationPaymentGetResponseSchema,
  PaymentInitiationPaymentListRequestSchema,
  PaymentInitiationPaymentListResponseSchema,
  PaymentInitiationPaymentReverseRequestSchema,
  PaymentInitiationPaymentReverseResponseSchema,
  PaymentInitiationPaymentTokenCreateRequestSchema,
  PaymentInitiationPaymentTokenCreateResponseSchema,
  PaymentInitiationRecipientCreateRequestSchema,
  PaymentInitiationRecipientCreateResponseSchema,
  PaymentInitiationRecipientGetRequestSchema,
  PaymentInitiationRecipientGetResponseSchema,
  PaymentInitiationRecipientListRequestSchema,
  PaymentInitiationRecipientListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentInitiationRouter = t.router({
  postPaymentInitiationRecipientCreate: t.procedure
    .input(PaymentInitiationRecipientCreateRequestSchema)
    .output(PaymentInitiationRecipientCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentReverse: t.procedure
    .input(PaymentInitiationPaymentReverseRequestSchema)
    .output(PaymentInitiationPaymentReverseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationRecipientGet: t.procedure
    .input(PaymentInitiationRecipientGetRequestSchema)
    .output(PaymentInitiationRecipientGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationRecipientList: t.procedure
    .input(PaymentInitiationRecipientListRequestSchema)
    .output(PaymentInitiationRecipientListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentCreate: t.procedure
    .input(PaymentInitiationPaymentCreateRequestSchema)
    .output(PaymentInitiationPaymentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentTokenCreate: t.procedure
    .input(PaymentInitiationPaymentTokenCreateRequestSchema)
    .output(PaymentInitiationPaymentTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationConsentCreate: t.procedure
    .input(PaymentInitiationConsentCreateRequestSchema)
    .output(PaymentInitiationConsentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationConsentGet: t.procedure
    .input(PaymentInitiationConsentGetRequestSchema)
    .output(PaymentInitiationConsentGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationConsentRevoke: t.procedure
    .input(PaymentInitiationConsentRevokeRequestSchema)
    .output(PaymentInitiationConsentRevokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationConsentPaymentExecute: t.procedure
    .input(PaymentInitiationConsentPaymentExecuteRequestSchema)
    .output(PaymentInitiationConsentPaymentExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentGet: t.procedure
    .input(PaymentInitiationPaymentGetRequestSchema)
    .output(PaymentInitiationPaymentGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentList: t.procedure
    .input(PaymentInitiationPaymentListRequestSchema)
    .output(PaymentInitiationPaymentListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
