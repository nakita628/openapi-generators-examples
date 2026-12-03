import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddEvidencePaymentDisputeResponseSchema,
  DisputeSummaryResponseSchema,
  FileEvidenceSchema,
  LineItemReferenceSchema,
  OrderLineItemsSchema,
  OrderSchema,
  OrderSearchPagedCollectionSchema,
  PaymentDisputeActivityHistorySchema,
  PaymentDisputeSchema,
  RefundItemSchema,
  RefundSchema,
  ReturnAddressSchema,
  ShippingFulfillmentPagedCollectionSchema,
  ShippingFulfillmentSchema,
  SimpleAmountSchema,
} from './components'

export const contract = {
  getOrder: oc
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
    .output(OrderSearchPagedCollectionSchema),
  getOrderOrderId: oc
    .route({
      method: 'GET',
      path: '/order/{orderId}',
      tags: ['order'],
      description:
        "Use this call to retrieve the contents of an order based on its unique identifier, <i>orderId</i>. This value was returned in the <b> getOrders</b> call's <b>orders.orderId</b> field when you searched for orders by creation date, modification date, or fulfillment status. Include the optional <b>fieldGroups</b> query parameter set to <code>TAX_BREAKDOWN</code> to return a breakdown of the taxes and fees. <br><br> The returned <b>Order</b> object contains information you can use to create and process fulfillments, including: <ul> <li>Information about the buyer and seller</li> <li>Information about the order's line items</li> <li> The plans for packaging, addressing and shipping the order</li> <li>The status of payment, packaging, addressing, and shipping the order</li> <li>A summary of monetary amounts specific to the order such as pricing, payments, and shipping costs</li> <li>A summary of applied taxes and fees, and optionally a breakdown of each </li></ul>",
      successDescription: 'Success',
    })
    .input(v.object({ orderId: v.string(), fieldGroups: v.optional(v.string()) }))
    .output(OrderSchema),
  getOrderOrderIdShippingFulfillment: oc
    .route({
      method: 'GET',
      path: '/order/{orderId}/shipping_fulfillment',
      tags: ['shipping_fulfillment'],
      description:
        "Use this call to retrieve the contents of all fulfillments currently defined for a specified order based on the order's unique identifier, <b>orderId</b>. This value is returned in the <b>getOrders</b> call's <b>members.orderId</b> field when you search for orders by creation date or shipment status.",
      successDescription: 'Success',
    })
    .input(v.object({ orderId: v.string() }))
    .output(ShippingFulfillmentPagedCollectionSchema),
  postOrderOrderIdShippingFulfillment: oc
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
    .output(v.object({})),
  getOrderOrderIdShippingFulfillmentFulfillmentId: oc
    .route({
      method: 'GET',
      path: '/order/{orderId}/shipping_fulfillment/{fulfillmentId}',
      tags: ['shipping_fulfillment'],
      description:
        "Use this call to retrieve the contents of a fulfillment based on its unique identifier, <b>fulfillmentId</b> (combined with the associated order's <b>orderId</b>). The <b>fulfillmentId</b> value was originally generated by the <b>createShippingFulfillment</b> call, and is returned by the <b>getShippingFulfillments</b> call in the <b>members.fulfillmentId</b> field.",
      successDescription: 'Success',
    })
    .input(v.object({ fulfillmentId: v.string(), orderId: v.string() }))
    .output(ShippingFulfillmentSchema),
  postOrderOrderIdIssueRefund: oc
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
    .output(RefundSchema),
  getPaymentDisputePaymentDisputeId: oc
    .route({
      method: 'GET',
      path: '/payment_dispute/{payment_dispute_id}',
      tags: ['payment_dispute'],
      summary: 'Get Payment Dispute Details',
      description:
        'This method retrieves detailed information on a specific payment dispute. The payment dispute identifier is passed in as path parameter at the end of the call URI.<br><br>Below is a summary of the information that is retrieved:<ul><li>Current status of payment dispute</li><li>Amount of the payment dispute</li><li>Reason the payment dispute was opened</li><li>Order and line items associated with the payment dispute</li><li>Seller response options if an action is currently required on the payment dispute</li><li>Details on the results of the payment dispute if it has been closed</li><li>Details on any evidence that was provided by the seller to fight the payment dispute</li></ul>',
      successDescription: 'Success',
    })
    .input(v.object({ payment_dispute_id: v.string() }))
    .output(PaymentDisputeSchema),
  postPaymentDisputePaymentDisputeIdAccept: oc
    .route({
      method: 'POST',
      path: '/payment_dispute/{payment_dispute_id}/accept',
      tags: ['payment_dispute'],
      summary: 'Accept Payment Dispute',
      description:
        'This method is used if the seller wishes to accept a payment dispute. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br>The <strong>revision</strong> field in the request payload is required, and the <strong>returnAddress</strong> field should be supplied if the seller is expecting the buyer to return the item. See the Request Payload section for more information on theste fields.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        payment_dispute_id: v.string(),
        returnAddress: v.optional(ReturnAddressSchema),
        revision: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
            ),
          ),
        ),
      }),
    ),
  getPaymentDisputePaymentDisputeIdActivity: oc
    .route({
      method: 'GET',
      path: '/payment_dispute/{payment_dispute_id}/activity',
      tags: ['payment_dispute'],
      summary: 'Get Payment Dispute Activity',
      description:
        'This method retrieve a log of activity for a payment dispute. The identifier of the payment dispute is passed in as a path parameter. The output includes a timestamp for each action of the payment dispute, from creation to resolution, and all steps in between.',
      successDescription: 'Success',
    })
    .input(v.object({ payment_dispute_id: v.string() }))
    .output(PaymentDisputeActivityHistorySchema),
  postPaymentDisputePaymentDisputeIdAddEvidence: oc
    .route({
      method: 'POST',
      path: '/payment_dispute/{payment_dispute_id}/add_evidence',
      tags: ['payment_dispute'],
      summary: 'Add an Evidence File',
      description:
        'This method is used by the seller to add one or more evidence files to address a payment dispute initiated by the buyer. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br><span class="tablenote"><strong>Note:</strong> All evidence files should be uploaded using <strong>addEvidence</strong> and <strong>updateEvidence</strong>  before the seller decides to contest the payment dispute. Once the seller has officially contested the dispute (using <strong>contestPaymentDispute</strong> or through My eBay), the <strong>addEvidence</strong> and <strong>updateEvidence</strong> methods can no longer be used. In the <strong>evidenceRequests</strong> array of the <strong>getPaymentDispute</strong> response, eBay prompts the seller with the type of evidence file(s) that will be needed to contest the payment dispute.</span><br><br>The file(s) to add are identified through the <strong>files</strong> array in the request payload.  Adding one or more new evidence files for a payment dispute triggers the creation of an evidence file, and the unique identifier for the new evidence file is automatically generated and returned in the <strong>evidenceId</strong> field of the <strong>addEvidence</strong> response payload upon a successful call.<br><br>The type of evidence being added should be specified in the <strong>evidenceType</strong> field. All files being added (if more than one) should correspond to this evidence type.<br><br>Upon a successful call, an <strong>evidenceId</strong> value is returned in the response. This indicates that a new evidence set has been created for the payment dispute, and this evidence set includes the evidence file(s) that were passed in to the <strong>fileId</strong> array. The <strong>evidenceId</strong> value will be needed if the seller wishes to add to the evidence set by using the <strong>updateEvidence</strong> method, or if they want to retrieve a specific evidence file within the evidence set by using the <strong>fetchEvidenceContent</strong> method.',
      successDescription: 'Success',
    })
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
    .output(AddEvidencePaymentDisputeResponseSchema),
  postPaymentDisputePaymentDisputeIdContest: oc
    .route({
      method: 'POST',
      path: '/payment_dispute/{payment_dispute_id}/contest',
      tags: ['payment_dispute'],
      summary: 'Contest Payment Dispute',
      description:
        'This method is used if the seller wishes to contest a payment dispute initiated by the buyer. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br><span class="tablenote"><strong>Note:</strong> Before contesting a payment dispute, the seller must upload all supporting files using the <strong>addEvidence</strong> and <strong>updateEvidence</strong> methods. Once the seller has officially contested the dispute (using <strong>contestPaymentDispute</strong>), the <strong>addEvidence</strong> and <strong>updateEvidence</strong> methods can no longer be used. In the <strong>evidenceRequests</strong> array of the <strong>getPaymentDispute</strong> response, eBay prompts the seller with the type of supporting file(s) that will be needed to contest the payment dispute.</span><br><br>If a seller decides to contest a payment dispute, that seller should be prepared to provide supporting documents such as proof of delivery, proof of authentication, or other documents. The type of supporting documents that the seller will provide will depend on why the buyer filed the payment dispute.<br><br>The <strong>revision</strong> field in the request payload is required, and the <strong>returnAddress</strong> field should be supplied if the seller is expecting the buyer to return the item. See the Request Payload section for more information on these fields.',
      successStatus: 204,
      successDescription: 'Success',
    })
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
        returnAddress: v.optional(ReturnAddressSchema),
        revision: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'This integer value indicates the revision number of the payment dispute. This field is required. The current <strong>revision</strong> number for a payment dispute can be retrieved with the <strong>getPaymentDispute</strong> method. Each time an action is taken against a payment dispute, this integer value increases by 1.',
            ),
          ),
        ),
      }),
    ),
  getPaymentDisputePaymentDisputeIdFetchEvidenceContent: oc
    .route({
      method: 'GET',
      path: '/payment_dispute/{payment_dispute_id}/fetch_evidence_content',
      tags: ['payment_dispute'],
      summary: 'Get Payment Dispute Evidence File',
      description:
        'This call retrieves a specific evidence file for a payment dispute. The following three identifying parameters are needed in the call URI:<ul><li><strong>payment_dispute_id</strong>: the identifier of the payment dispute. The identifier of each payment dispute is returned in the <strong>getPaymentDisputeSummaries</strong> response.</li><li><strong>evidence_id</strong>: the identifier of the evidential file set. The identifier of an evidential file set for a payment dispute is returned under the <strong>evidence</strong> array in the <strong>getPaymentDispute</strong> response.</li><li><strong>file_id</strong>: the identifier of an evidential file. This file must belong to the evidential file set identified through the <strong>evidence_id</strong> query parameter. The identifier of each evidential file is returned under the <strong>evidence.files</strong> array in the <strong>getPaymentDispute</strong> response.</li></ul><p>An actual binary file is returned if the call is successful. An error will occur if any of three identifiers are invalid.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ payment_dispute_id: v.string(), evidence_id: v.string(), file_id: v.string() }),
    ),
  postPaymentDisputePaymentDisputeIdUpdateEvidence: oc
    .route({
      method: 'POST',
      path: '/payment_dispute/{payment_dispute_id}/update_evidence',
      tags: ['payment_dispute'],
      summary: 'Update evidence',
      description:
        'This method is used by the seller to update an existing evidence set for a payment dispute with one or more evidence files. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br><span class="tablenote"><strong>Note:</strong> All evidence files should be uploaded using <strong>addEvidence</strong> and <strong>updateEvidence</strong>  before the seller decides to contest the payment dispute. Once the seller has officially contested the dispute (using <strong>contestPaymentDispute</strong> or through My eBay), the <strong>addEvidence</strong> and <strong>updateEvidence</strong> methods can no longer be used. In the <strong>evidenceRequests</strong> array of the <strong>getPaymentDispute</strong> response, eBay prompts the seller with the type of evidence file(s) that will be needed to contest the payment dispute.</span><br><br>The unique identifier of the evidence set to update is specified through the <strong>evidenceId</strong> field, and the file(s) to add are identified through the <strong>files</strong> array in the request payload. The unique identifier for an evidence file is automatically generated and returned in the <strong>fileId</strong> field of the <strong>uploadEvidence</strong> response payload upon a successful call. Sellers must make sure to capture the <strong>fileId</strong> value for each evidence file that is uploaded with the <strong>uploadEvidence</strong> method.<br><br>The type of evidence being added should be specified in the <strong>evidenceType</strong> field.  All files being added (if more than one) should correspond to this evidence type.<br><br>Upon a successful call, an http status code of <code>204 Success</code> is returned. There is no response payload unless an error occurs. To verify that a new file is a part of the evidence set, the seller can use the <strong>fetchEvidenceContent</strong> method, passing in the proper <strong>evidenceId</strong> and <strong>fileId</strong> values.',
      successStatus: 204,
      successDescription: 'Success',
    })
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
    ),
  postPaymentDisputePaymentDisputeIdUploadEvidenceFile: oc
    .route({
      method: 'POST',
      path: '/payment_dispute/{payment_dispute_id}/upload_evidence_file',
      tags: ['payment_dispute'],
      summary: 'Upload an Evidence File',
      description:
        'This method is used to upload an evidence file for a contested payment dispute. The unique identifier of the payment dispute is passed in as a path parameter, and unique identifiers for payment disputes can be retrieved with the <strong>getPaymentDisputeSummaries</strong> method.<br><br><span class="tablenote"><strong>Note:</strong> The <strong>uploadEvidenceFile</strong> only uploads an encrypted, binary image file (using <strong>multipart/form-data</strong> HTTP request header), and does not have a JSON-based request payload.<br><br>Use \'file\' as the name of the key that you use to upload the image file. The upload will not be successful if a different key name is used.<br><br>The three image formats supported at this time are <strong>.JPEG</strong>, <strong>.JPG</strong>, and <strong>.PNG</strong>.</span><br><br>After the file is successfully uploaded, the seller will need to grab the <strong>fileId</strong> value in the response payload to add this file to a new evidence set using the <strong>addEvidence</strong> method, or to add this file to an existing evidence set using the <strong>updateEvidence</strong> method.',
      successDescription: 'Success',
    })
    .input(v.object({ payment_dispute_id: v.string() }))
    .output(FileEvidenceSchema),
  getPaymentDisputeSummary: oc
    .route({
      method: 'GET',
      path: '/payment_dispute_summary',
      tags: ['payment_dispute'],
      summary: 'Search Payment Dispute by Filters',
      description:
        'This method is used retrieve one or more payment disputes filed against the seller. These payment disputes can be open or recently closed. The following filter types are available in the request payload to control the payment disputes that are returned:<ul><li>Dispute filed against a specific order (<b>order_id</b> parameter is used)</li><li>Dispute(s) filed by a specific buyer (<b>buyer_username</b> parameter is used)</li><li>Dispute(s) filed within a specific date range (<b>open_date_from</b> and/or <b>open_date_to</b> parameters are used)</li><li>Disputes in a specific state (<b>payment_dispute_status</b> parameter is used)</li></ul>More than one of these filter types can be used together. See the request payload request fields for more information about how each filter is used.<br><br>If none of the filters are used, all open and recently closed payment disputes are returned.<br><br>Pagination is also available. See the <b>limit</b> and <b>offset</b> fields for more information on how pagination is used for this method.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        order_id: v.optional(v.string()),
        buyer_username: v.optional(v.string()),
        open_date_from: v.optional(v.string()),
        open_date_to: v.optional(v.string()),
        payment_dispute_status: v.optional(v.string()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(DisputeSummaryResponseSchema),
}
