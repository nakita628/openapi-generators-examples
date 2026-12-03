import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  postPaymentInitiationConsentCreate: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationConsentCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationConsentCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationConsentGet: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationConsentGetRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationConsentGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationConsentPaymentExecute: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationConsentPaymentExecuteRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationConsentPaymentExecuteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationConsentRevoke: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationConsentRevokeRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationConsentRevokeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentCreate: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationPaymentCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationPaymentCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentGet: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationPaymentGetRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationPaymentGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentList: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationPaymentListRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationPaymentListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentReverse: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationPaymentReverseRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationPaymentReverseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationPaymentTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationPaymentTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationPaymentTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationRecipientCreate: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationRecipientCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationRecipientCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationRecipientGet: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationRecipientGetRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationRecipientGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentInitiationRecipientList: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentInitiationRecipientListRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentInitiationRecipientListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
