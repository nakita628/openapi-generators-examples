import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LineItemReferenceSchema,
  OrderSchema,
  OrderSearchPagedCollectionSchema,
  RefundItemSchema,
  RefundSchema,
  ShippingFulfillmentPagedCollectionSchema,
  ShippingFulfillmentSchema,
  SimpleAmountSchema,
} from '../components'

const t = initTRPC.create()

export const orderRouter = t.router({
  getOrder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fieldGroups: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          orderIds: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSearchPagedCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrderOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fieldGroups: Schema.optionalKey(Schema.String), orderId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrderOrderIdShippingFulfillment: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShippingFulfillmentPagedCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrderOrderIdShippingFulfillment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String,
          lineItems: Schema.optionalKey(
            Schema.Array(LineItemReferenceSchema).annotate({
              description:
                'This array contains a list of or more line items and the quantity that will be shipped in the same package.',
            }),
          ),
          shippedDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is the actual date and time that the fulfillment package was shipped. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. The seller should use the actual date/time that the package was shipped, but if this field is omitted, it will default to the current date/time.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code><br><br><b>Default:</b> The current date and time.',
            }),
          ),
          shippingCarrierCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the shipping carrier being used to ship the line item(s). Technically, the <strong>shippingCarrierCode</strong> and <strong>trackingNumber</strong> fields are optional, but generally these fields will be provided if the shipping carrier and tracking number are known. <br><br><span class="tablenote"><strong>Note:</strong> Use the Trading API\'s <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call to retrieve the latest shipping carrier enumeration values. When making the <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call, include the <strong>DetailName</strong> field in the request payload and set its value to <code>ShippingCarrierDetails</code>. Each valid shipping carrier enumeration value is returned in a <strong>ShippingCarrierDetails.ShippingCarrier</strong> field in the response payload.</span>',
            }),
          ),
          trackingNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tracking number provided by the shipping carrier for this fulfillment. The seller should be careful that this tracking number is accurate since the buyer will use this tracking number to track shipment, and eBay has no way to verify the accuracy of this number.<br><br>This field and the <b>shippingCarrierCode</b> field are mutually dependent. If you include one, you must also include the other.<br><br><span class="tablenote"><strong>Note:</strong> If you include <b>trackingNumber</b> (and <b>shippingCarrierCode</b>) in the request, the resulting fulfillment\'s ID (returned in the HTTP location code) is the tracking number. If you do not include shipment tracking information, the resulting fulfillment ID will default to an arbitrary number such as <code>999</code>.</span><br><span class="tablenote"><strong>Note:</strong> Only alphanumeric characters are supported for shipment tracking numbers. Spaces, hyphens, and all other special characters are not supported. Do not include a space in the tracking number even if a space appears in the tracking number on the shipping label.</span>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrderOrderIdShippingFulfillmentFulfillmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fulfillmentId: Schema.String, orderId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingFulfillmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrderOrderIdIssueRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String,
          comment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This free-text field allows the seller to clarify why the refund is being issued to the buyer.<br><br><b>Max Length</b>: 100',
            }),
          ),
          orderLevelRefundAmount: Schema.optionalKey(
            SimpleAmountSchema.annotate({
              description:
                'This container is used to specify the amount of the refund for the entire order. If a seller wants to issue a refund for an individual line item within a multiple line item order, the seller would use the <b>refundItems</b> array instead.',
            }),
          ),
          reasonForRefund: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The enumeration value passed into this field indicates the reason for the refund. One of the defined enumeration values in the <b>ReasonForRefundEnum</b> type must be used.<br><br>This field is required, and it is highly recommended that sellers use the correct refund reason, especially in the case of a buyer-requested cancellation or 'buyer remorse' return to indicate that there was nothing wrong with the item(s) or with the shipment of the order.<br><br><span class=\"tablenote\"><strong>Note:</strong> If issuing refunds for more than one order line item, keep in mind that the refund reason must be the same for each of the order line items. If the refund reason is different for one or more order line items in an order, the seller would need to make separate <b>issueRefund</b> calls, one for each refund reason. </span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ReasonForRefundEnum'>eBay API documentation</a>",
            }),
          ),
          refundItems: Schema.optionalKey(
            Schema.Array(RefundItemSchema).annotate({
              description:
                'The <b>refundItems</b> array is only required if the seller is issuing a refund for one or more individual order line items in a multiple line item order. Otherwise, the seller just uses the <b>orderLevelRefundAmount</b> container to specify the amount of the refund for the entire order.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
