import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(64),
          ),
          'Current date and time',
        ),
        disputed_transaction_id: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9A-Z_]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 10),
        next_page_token: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          'The first page of data',
        ),
        dispute_state: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9A-Z_]+$/), v.minCodePoints(1), v.maxCodePoints(2000)),
        ),
        update_time_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(64),
          ),
        ),
        update_time_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(64),
          ),
        ),
      }),
    )
    .output(DisputeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomerDisputesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CustomerDisputesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        body: PatchRequestSchema,
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdProvideEvidence: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAppeal: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAcceptClaim: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAdjudicate: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        adjudication_outcome: v.pipe(
          v.picklist(['BUYER_FAVOR', 'SELLER_FAVOR']),
          v.description('The outcome of the adjudication.'),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdRequireEvidence: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        action: v.pipe(
          v.picklist(['BUYER_EVIDENCE', 'SELLER_EVIDENCE']),
          v.description(
            'The action. Indicates whether the state change enables the customer or merchant to submit evidence.',
          ),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdEscalate: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        note: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description('The notes about the escalation of the dispute to a claim.'),
          ),
        ),
        buyer_escalation_reason: v.optional(BuyerEscalationReasonSchema),
      }),
    )
    .output(EscalateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdSendMessage: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdMakeOffer: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        note: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description("The merchant's notes about the offer."),
        ),
        offer_amount: v.optional(
          v.pipe(MoneySchema, v.description('The amount proposed to resolve the dispute.')),
        ),
        return_shipping_address: v.optional(
          v.pipe(
            AddressPortableSchema,
            v.description(
              'The return address for the item. Required when the customer must return an item to the merchant for the <code>MERCHANDISE_OR_SERVICE_NOT_AS_DESCRIBED</code> dispute reason, especially if the refund amount is less than the dispute amount.',
            ),
          ),
        ),
        invoice_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
            v.description(
              "The merchant-provided ID of the invoice for the refund. This optional value maps the refund to an invoice ID in the merchant's system.",
            ),
          ),
        ),
        offer_type: OfferTypeSchema,
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAcceptOffer: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        note: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
            v.description(
              'The customer notes about accepting of offer. PayPal can but the merchant cannot view these notes.',
            ),
          ),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdDenyOffer: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        note: v.pipe(
          v.pipe(v.string(), v.regex(/^(.|\r?\n)*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'The customer notes about the denial of offer. PayPal can but the merchant cannot view these notes.',
          ),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdAcknowledgeReturnItem: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerDisputesIdProvideSupportingInfo: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(SubsequentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
