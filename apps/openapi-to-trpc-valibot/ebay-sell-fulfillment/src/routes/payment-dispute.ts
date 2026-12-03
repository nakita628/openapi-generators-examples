import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddEvidencePaymentDisputeResponseSchema,
  FileEvidenceSchema,
  OrderLineItemsSchema,
  PaymentDisputeActivityHistorySchema,
  PaymentDisputeSchema,
  ReturnAddressSchema,
} from '../components'

const t = initTRPC.create()

export const paymentDisputeRouter = t.router({
  getPaymentDisputePaymentDisputeId: t.procedure
    .input(v.object({ payment_dispute_id: v.string() }))
    .output(PaymentDisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdAccept: t.procedure
    .input(
      v.object({
        payment_dispute_id: v.string(),
        returnAddress: v.optional(
          v.pipe(
            ReturnAddressSchema,
            v.description(
              'This container is used if the seller wishes to provide a return address to the buyer. This container should be used if the seller is requesting that the buyer return the item.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentDisputePaymentDisputeIdActivity: t.procedure
    .input(v.object({ payment_dispute_id: v.string() }))
    .output(PaymentDisputeActivityHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdAddEvidence: t.procedure
    .input(
      v.object({
        payment_dispute_id: v.string(),
        evidenceType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field. See the <strong>EvidenceTypeEnum</strong> type for the supported evidence types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.array(FileEvidenceSchema),
            v.description(
              'This array is used to specify one or more evidence files that will become part of a new evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array.<br><br> The unique identifier of an evidence file is returned in the response payload of the <strong>uploadEvidence</strong> method.',
            ),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(OrderLineItemsSchema),
            v.description(
              'This required array identifies the order line item(s) for which the evidence file(s) will be applicable. Both the <strong>itemId</strong> and <strong>lineItemID</strong> fields are needed to identify each order line item, and both of these values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <strong>getPaymentDispute</strong> response.',
            ),
          ),
        ),
      }),
    )
    .output(AddEvidencePaymentDisputeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdContest: t.procedure
    .input(
      v.object({
        payment_dispute_id: v.string(),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This field shows information that the seller provides about the dispute, such as the basis for the dispute, any relevant evidence, tracking numbers, and so forth.<br><br>This field is limited to 1000 characters.',
            ),
          ),
        ),
        returnAddress: v.optional(
          v.pipe(
            ReturnAddressSchema,
            v.description(
              'This container is needed if the seller is requesting that the buyer return the item. If this container is used, all relevant fields must be included, including <strong>fullName</strong> and <strong>primaryPhone</strong>.',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentDisputePaymentDisputeIdFetchEvidenceContent: t.procedure
    .input(
      v.object({ payment_dispute_id: v.string(), evidence_id: v.string(), file_id: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdUpdateEvidence: t.procedure
    .input(
      v.object({
        payment_dispute_id: v.string(),
        evidenceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the evidence set that is being updated with new evidence files.',
            ),
          ),
        ),
        evidenceType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field. See the <strong>EvidenceTypeEnum</strong> type for the supported evidence types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
            ),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.array(FileEvidenceSchema),
            v.description(
              'This array is used to specify one or more evidence files that will be added to the evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array.<br><br> The unique identifier of an evidence file is returned in the response payload of the <strong>uploadEvidence</strong> method.',
            ),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            v.array(OrderLineItemsSchema),
            v.description(
              'This required array identifies the order line item(s) for which the evidence file(s) will be applicable. Both the <strong>itemId</strong> and <strong>lineItemID</strong> fields are needed to identify each order line item, and both of these values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <strong>getPaymentDispute</strong> response.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdUploadEvidenceFile: t.procedure
    .input(v.object({ payment_dispute_id: v.string() }))
    .output(FileEvidenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
