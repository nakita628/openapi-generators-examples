import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddEvidencePaymentDisputeResponseSchema,
  FileEvidenceSchema,
  OrderLineItemsSchema,
  PaymentDisputeActivityHistorySchema,
  PaymentDisputeSchema,
  ReturnAddressSchema,
} from '../components'

export const getPaymentDisputePaymentDisputeId = os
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
  .output(PaymentDisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentDisputePaymentDisputeIdAccept = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentDisputePaymentDisputeIdActivity = os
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
  .output(PaymentDisputeActivityHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentDisputePaymentDisputeIdAddEvidence = os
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
  .output(AddEvidencePaymentDisputeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentDisputePaymentDisputeIdContest = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentDisputePaymentDisputeIdFetchEvidenceContent = os
  .route({
    method: 'GET',
    path: '/payment_dispute/{payment_dispute_id}/fetch_evidence_content',
    tags: ['payment_dispute'],
    summary: 'Get Payment Dispute Evidence File',
    description:
      'This call retrieves a specific evidence file for a payment dispute. The following three identifying parameters are needed in the call URI:<ul><li><strong>payment_dispute_id</strong>: the identifier of the payment dispute. The identifier of each payment dispute is returned in the <strong>getPaymentDisputeSummaries</strong> response.</li><li><strong>evidence_id</strong>: the identifier of the evidential file set. The identifier of an evidential file set for a payment dispute is returned under the <strong>evidence</strong> array in the <strong>getPaymentDispute</strong> response.</li><li><strong>file_id</strong>: the identifier of an evidential file. This file must belong to the evidential file set identified through the <strong>evidence_id</strong> query parameter. The identifier of each evidential file is returned under the <strong>evidence.files</strong> array in the <strong>getPaymentDispute</strong> response.</li></ul><p>An actual binary file is returned if the call is successful. An error will occur if any of three identifiers are invalid.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ payment_dispute_id: v.string(), evidence_id: v.string(), file_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentDisputePaymentDisputeIdUpdateEvidence = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentDisputePaymentDisputeIdUploadEvidenceFile = os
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
  .output(FileEvidenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
