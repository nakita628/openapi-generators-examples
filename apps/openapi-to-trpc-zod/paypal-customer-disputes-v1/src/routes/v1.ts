import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressPortableSchema,
  BuyerEscalationReasonSchema,
  DisputeSchema,
  DisputeSearchSchema,
  EscalateResponseSchema,
  MoneySchema,
  OfferTypeSchema,
  PatchRequestSchema,
  SubsequentActionSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CustomerDisputes: t.procedure
    .input(
      z.object({
        start_time: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64)
          .default('Current date and time')
          .exactOptional(),
        disputed_transaction_id: z
          .string()
          .regex(/^[0-9A-Z_]+$/)
          .min(1)
          .max(255)
          .exactOptional(),
        page_size: z.int().min(1).max(50).default(10).exactOptional(),
        next_page_token: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]+$/)
          .min(1)
          .max(255)
          .default('The first page of data')
          .exactOptional(),
        dispute_state: z
          .string()
          .regex(/^[0-9A-Z_]+$/)
          .min(1)
          .max(2000)
          .exactOptional(),
        update_time_before: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64)
          .exactOptional(),
        update_time_after: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DisputeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerDisputesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(DisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CustomerDisputesId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
        body: PatchRequestSchema,
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdProvideEvidence: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAppeal: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAcceptClaim: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAdjudicate: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
        adjudication_outcome: z
          .enum(['BUYER_FAVOR', 'SELLER_FAVOR'])
          .meta({ description: 'The outcome of the adjudication.' }),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdRequireEvidence: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
        action: z
          .enum(['BUYER_EVIDENCE', 'SELLER_EVIDENCE'])
          .meta({
            description:
              'The action. Indicates whether the state change enables the customer or merchant to submit evidence.',
          }),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdEscalate: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
        note: z
          .string()
          .regex(/^(.|\r?\n)*$/)
          .min(1)
          .max(2000)
          .meta({ description: 'The notes about the escalation of the dispute to a claim.' })
          .exactOptional(),
        buyer_escalation_reason: BuyerEscalationReasonSchema.exactOptional(),
      }),
    )
    .output(EscalateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdSendMessage: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdMakeOffer: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
        note: z
          .string()
          .regex(/^(.|\r?\n)*$/)
          .min(1)
          .max(2000)
          .meta({ description: "The merchant's notes about the offer." }),
        offer_amount: MoneySchema.meta({
          description: 'The amount proposed to resolve the dispute.',
        }).exactOptional(),
        return_shipping_address: AddressPortableSchema.meta({
          description:
            'The return address for the item. Required when the customer must return an item to the merchant for the <code>MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED</code> dispute reason, especially if the refund amount is less than the dispute amount.',
        }).exactOptional(),
        invoice_id: z
          .string()
          .regex(/^.*$/)
          .min(1)
          .max(127)
          .meta({
            description:
              "The merchant-provided ID of the invoice for the refund. This optional value maps the refund to an invoice ID in the merchant's system.",
          })
          .exactOptional(),
        offer_type: OfferTypeSchema,
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAcceptOffer: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
        note: z
          .string()
          .regex(/^(.|\r?\n)*$/)
          .min(1)
          .max(2000)
          .meta({
            description:
              'The customer notes about accepting of offer. PayPal can but the merchant cannot view these notes.',
          })
          .exactOptional(),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdDenyOffer: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
        note: z
          .string()
          .regex(/^(.|\r?\n)*$/)
          .min(1)
          .max(2000)
          .meta({
            description:
              'The customer notes about the denial of offer. PayPal can but the merchant cannot view these notes.',
          }),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAcknowledgeReturnItem: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdProvideSupportingInfo: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[A-Za-z0-9-]+$/)
          .min(1)
          .max(255),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
