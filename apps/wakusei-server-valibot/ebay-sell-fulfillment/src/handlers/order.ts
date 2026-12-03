import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getOrder = os
  .route({
    method: 'GET',
    path: '/order',
    tags: ['order'],
    description:
      'Use this call to search for and retrieve one or more orders based on their creation date, last modification date, or fulfillment status using the <b>filter</b> parameter. You can alternatively specify a list of orders using the <b>orderIds</b> parameter. Include the optional <b>fieldGroups</b> query parameter set to <code>TAX_BREAKDOWN</code> to return a breakdown of the taxes and fees. <br><br> The returned <b>Order</b> objects contain information you can use to create and process fulfillments, including: <ul> <li>Information about the buyer and seller</li> <li>Information about the order\'s line items</li> <li>The plans for packaging, addressing and shipping the order</li> <li>The status of payment, packaging, addressing, and shipping the order</li> <li>A summary of monetary amounts specific to the order such as pricing, payments, and shipping costs</li> <li>A summary of applied taxes and fees, and optionally a breakdown of each </li></ul> <br><br> <span class="tablenote"><strong>Important:</strong> In this call, the <b>cancelStatus.cancelRequests</b> array is returned but is always empty. Use the <b>getOrder</b> call instead, which returns this array fully populated with information about any cancellation requests.</span>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      fieldGroups: v.optional(v.string()),
      filter: v.optional(v.string()),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
      orderIds: v.optional(v.string()),
    }),
  )
  .output(OrderSearchPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrderOrderId = os
  .route({
    method: 'GET',
    path: '/order/{orderId}',
    tags: ['order'],
    description:
      "Use this call to retrieve the contents of an order based on its unique identifier, <i>orderId</i>. This value was returned in the <b> getOrders</b> call's <b>orders.orderId</b> field when you searched for orders by creation date, modification date, or fulfillment status. Include the optional <b>fieldGroups</b> query parameter set to <code>TAX_BREAKDOWN</code> to return a breakdown of the taxes and fees. <br><br> The returned <b>Order</b> object contains information you can use to create and process fulfillments, including: <ul> <li>Information about the buyer and seller</li> <li>Information about the order's line items</li> <li> The plans for packaging, addressing and shipping the order</li> <li>The status of payment, packaging, addressing, and shipping the order</li> <li>A summary of monetary amounts specific to the order such as pricing, payments, and shipping costs</li> <li>A summary of applied taxes and fees, and optionally a breakdown of each </li></ul>",
    successDescription: 'Success',
  })
  .input(v.object({ orderId: v.string(), fieldGroups: v.optional(v.string()) }))
  .output(OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrderOrderIdShippingFulfillment = os
  .route({
    method: 'GET',
    path: '/order/{orderId}/shipping_fulfillment',
    tags: ['shipping_fulfillment'],
    description:
      "Use this call to retrieve the contents of all fulfillments currently defined for a specified order based on the order's unique identifier, <b>orderId</b>. This value is returned in the <b>getOrders</b> call's <b>members.orderId</b> field when you search for orders by creation date or shipment status.",
    successDescription: 'Success',
  })
  .input(v.object({ orderId: v.string() }))
  .output(ShippingFulfillmentPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrderOrderIdShippingFulfillment = os
  .route({
    method: 'POST',
    path: '/order/{orderId}/shipping_fulfillment',
    tags: ['shipping_fulfillment'],
    description:
      'When you group an order\'s line items into one or more packages, each package requires a corresponding plan for handling, addressing, and shipping; this is a <i>shipping fulfillment</i>. For each package, execute this call once to generate a shipping fulfillment associated with that package. <br><br> <span class="tablenote"><strong>Note:</strong> A single line item in an order can consist of multiple units of a purchased item, and one unit can consist of multiple parts or components. Although these components might be provided by the manufacturer in separate packaging, the seller must include all components of a given line item in the same package.</span> <br><br>Before using this call for a given package, you must determine which line items are in the package. If the package has been shipped, you should provide the date of shipment in the request. If not provided, it will default to the current date and time.',
    successStatus: 201,
    successDescription:
      'Created. The call also returns the following location code: <br><br><code>{ENV}/sell/fulfillment/v1/order/{ORDERID}/shipping_fulfillment/{FULFILLMENTID}</code> <br><br>The <code>ENV</code> string is the HTTPS path to the same eBay supported environment in which this call was issued. The <code>ORDERID</code> parameter is the unique identifier of the order addressed by this call; for example, <code>01-03955-36441</code>. The <code>FULFILLMENTID</code> parameter identifies the newly created fulfillment; for example, <code>9405509699937003457459</code>. Use this Get Fulfillment URI to retrieve the contents of the new fulfillment.',
  })
  .input(
    v.object({
      orderId: v.string(),
      lineItems: v.optional(
        v.pipe(
          v.array(LineItemReferenceSchema),
          v.description(
            'This array contains a list of or more line items and the quantity that will be shipped in the same package.',
          ),
        ),
      ),
      shippedDate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This is the actual date and time that the fulfillment package was shipped. This timestamp is in ISO 8601 format, which uses the 24-hour Universal Coordinated Time (UTC) clock. The seller should use the actual date/time that the package was shipped, but if this field is omitted, it will default to the current date/time.<br><br><b>Format:</b> <code>[YYYY]-[MM]-[DD]T[hh]:[mm]:[ss].[sss]Z</code> <br><b>Example:</b> <code>2015-08-04T19:09:02.768Z</code><br><br><b>Default:</b> The current date and time.',
          ),
        ),
      ),
      shippingCarrierCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the shipping carrier being used to ship the line item(s). Technically, the <strong>shippingCarrierCode</strong> and <strong>trackingNumber</strong> fields are optional, but generally these fields will be provided if the shipping carrier and tracking number are known. <br><br><span class="tablenote"><strong>Note:</strong> Use the Trading API\'s <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call to retrieve the latest shipping carrier enumeration values. When making the <a href="https://developer.ebay.com/devzone/XML/docs/Reference/eBay/GeteBayDetails.html " target="_blank">GeteBayDetails</a> call, include the <strong>DetailName</strong> field in the request payload and set its value to <code>ShippingCarrierDetails</code>. Each valid shipping carrier enumeration value is returned in a <strong>ShippingCarrierDetails.ShippingCarrier</strong> field in the response payload.</span>',
          ),
        ),
      ),
      trackingNumber: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The tracking number provided by the shipping carrier for this fulfillment. The seller should be careful that this tracking number is accurate since the buyer will use this tracking number to track shipment, and eBay has no way to verify the accuracy of this number.<br><br>This field and the <b>shippingCarrierCode</b> field are mutually dependent. If you include one, you must also include the other.<br><br><span class="tablenote"><strong>Note:</strong> If you include <b>trackingNumber</b> (and <b>shippingCarrierCode</b>) in the request, the resulting fulfillment\'s ID (returned in the HTTP location code) is the tracking number. If you do not include shipment tracking information, the resulting fulfillment ID will default to an arbitrary number such as <code>999</code>.</span><br><span class="tablenote"><strong>Note:</strong> Only alphanumeric characters are supported for shipment tracking numbers. Spaces, hyphens, and all other special characters are not supported. Do not include a space in the tracking number even if a space appears in the tracking number on the shipping label.</span>',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrderOrderIdShippingFulfillmentFulfillmentId = os
  .route({
    method: 'GET',
    path: '/order/{orderId}/shipping_fulfillment/{fulfillmentId}',
    tags: ['shipping_fulfillment'],
    description:
      "Use this call to retrieve the contents of a fulfillment based on its unique identifier, <b>fulfillmentId</b> (combined with the associated order's <b>orderId</b>). The <b>fulfillmentId</b> value was originally generated by the <b>createShippingFulfillment</b> call, and is returned by the <b>getShippingFulfillments</b> call in the <b>members.fulfillmentId</b> field.",
    successDescription: 'Success',
  })
  .input(v.object({ fulfillmentId: v.string(), orderId: v.string() }))
  .output(ShippingFulfillmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrderOrderIdIssueRefund = os
  .route({
    method: 'POST',
    path: '/order/{order_id}/issue_refund',
    tags: ['order'],
    summary: 'Issue Refund',
    description:
      '<div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span> Due to EU &amp; UK Payments regulatory requirements, an additional security verification via Digital Signatures is required for certain API calls that are made on behalf of EU/UK sellers, including <b>issueRefund</b>. Please refer to <a href="/develop/guides/digital-signatures-for-apis " target="_blank">Digital Signatures for APIs</a> to learn more on the impacted APIs and the process to create signatures to be included in the HTTP payload.</p></div><br> This method allows a seller to issue a full or partial refund to a buyer for an order. Full or partial refunds can be issued at the order level or line item level.<br><br>The refunds issued through this method are processed asynchronously, so the refund will not show as \'Refunded\' right away. A seller will have to make a subsequent <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> call to check the status of the refund.  The status of an order refund can be found in the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrder#response.paymentSummary.refunds.refundStatus" target="_blank">paymentSummary.refunds.refundStatus</a> field of the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> response.',
  })
  .input(
    v.object({
      order_id: v.string(),
      comment: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This free-text field allows the seller to clarify why the refund is being issued to the buyer.<br><br><b>Max Length</b>: 100',
          ),
        ),
      ),
      orderLevelRefundAmount: v.optional(SimpleAmountSchema),
      reasonForRefund: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The enumeration value passed into this field indicates the reason for the refund. One of the defined enumeration values in the <b>ReasonForRefundEnum</b> type must be used.<br><br>This field is required, and it is highly recommended that sellers use the correct refund reason, especially in the case of a buyer-requested cancellation or 'buyer remorse' return to indicate that there was nothing wrong with the item(s) or with the shipment of the order.<br><br><span class=\"tablenote\"><strong>Note:</strong> If issuing refunds for more than one order line item, keep in mind that the refund reason must be the same for each of the order line items. If the refund reason is different for one or more order line items in an order, the seller would need to make separate <b>issueRefund</b> calls, one for each refund reason. </span> For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/fulfillment/types/api:ReasonForRefundEnum'>eBay API documentation</a>",
          ),
        ),
      ),
      refundItems: v.optional(
        v.pipe(
          v.array(RefundItemSchema),
          v.description(
            'The <b>refundItems</b> array is only required if the seller is issuing a refund for one or more individual order line items in a multiple line item order. Otherwise, the seller just uses the <b>orderLevelRefundAmount</b> container to specify the amount of the refund for the entire order.',
          ),
        ),
      ),
    }),
  )
  .output(RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
