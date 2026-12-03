import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaymentDisputeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_dispute_id: Schema.String,
          returnAddress: Schema.optionalKey(
            ReturnAddressSchema.annotate({
              description:
                'This container is used if the seller wishes to provide a return address to the buyer. This container should be used if the seller is requesting that the buyer return the item.',
            }),
          ),
          revision: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentDisputePaymentDisputeIdActivity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaymentDisputeActivityHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdAddEvidence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_dispute_id: Schema.String,
          evidenceType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field. See the <strong>EvidenceTypeEnum</strong> type for the supported evidence types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
            }),
          ),
          files: Schema.optionalKey(
            Schema.Array(FileEvidenceSchema).annotate({
              description:
                'This array is used to specify one or more evidence files that will become part of a new evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array.<br><br> The unique identifier of an evidence file is returned in the response payload of the <strong>uploadEvidence</strong> method.',
            }),
          ),
          lineItems: Schema.optionalKey(
            Schema.Array(OrderLineItemsSchema).annotate({
              description:
                'This required array identifies the order line item(s) for which the evidence file(s) will be applicable. Both the <strong>itemId</strong> and <strong>lineItemID</strong> fields are needed to identify each order line item, and both of these values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <strong>getPaymentDispute</strong> response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddEvidencePaymentDisputeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdContest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_dispute_id: Schema.String,
          note: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field shows information that the seller provides about the dispute, such as the basis for the dispute, any relevant evidence, tracking numbers, and so forth.<br><br>This field is limited to 1000 characters.',
            }),
          ),
          returnAddress: Schema.optionalKey(
            ReturnAddressSchema.annotate({
              description:
                'This container is needed if the seller is requesting that the buyer return the item. If this container is used, all relevant fields must be included, including <strong>fullName</strong> and <strong>primaryPhone</strong>.',
            }),
          ),
          revision: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentDisputePaymentDisputeIdFetchEvidenceContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_dispute_id: Schema.String,
          evidence_id: Schema.String,
          file_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdUpdateEvidence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_dispute_id: Schema.String,
          evidenceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the evidence set that is being updated with new evidence files.',
            }),
          ),
          evidenceType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "This field is used to indicate the type of evidence being provided through one or more evidence files. All evidence files (if more than one) should be associated with the evidence type passed in this field. See the <strong>EvidenceTypeEnum</strong> type for the supported evidence types. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:EvidenceTypeEnum'>eBay API documentation</a>",
            }),
          ),
          files: Schema.optionalKey(
            Schema.Array(FileEvidenceSchema).annotate({
              description:
                'This array is used to specify one or more evidence files that will be added to the evidence set associated with a payment dispute. At least one evidence file must be specified in the <strong>files</strong> array.<br><br> The unique identifier of an evidence file is returned in the response payload of the <strong>uploadEvidence</strong> method.',
            }),
          ),
          lineItems: Schema.optionalKey(
            Schema.Array(OrderLineItemsSchema).annotate({
              description:
                'This required array identifies the order line item(s) for which the evidence file(s) will be applicable. Both the <strong>itemId</strong> and <strong>lineItemID</strong> fields are needed to identify each order line item, and both of these values are returned under the <strong>evidenceRequests.lineItems</strong> array in the <strong>getPaymentDispute</strong> response.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDisputePaymentDisputeIdUploadEvidenceFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileEvidenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
