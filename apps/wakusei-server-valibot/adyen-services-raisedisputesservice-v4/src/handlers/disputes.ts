import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AttachDocumentResponseSchema,
  AttachmentTypeSchema,
  CancelledInfoUpdateSchema,
  DisputeAttachmentSchema,
  DisputeRequestSchema,
  DisputeResponseSchema,
  DisputeStatusSchema,
  NotAsDescribedInfoUpdateSchema,
  PatchableDuplicateInfoSchema,
  PatchableFraudInfoSchema,
  PatchableNotDeliveredInfoSchema,
  PatchableOtherInfoSchema,
} from '../components'

export const getDisputes = os
  .route({
    method: 'GET',
    path: '/disputes',
    tags: ['Raise Disputes'],
    summary: 'Get a list of raised disputes',
    description:
      'Returns a list of raised disputes that match the query parameters.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next page when applicable. You can use the links to page through the results. The response also returns links to the previous page when applicable.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      status: v.optional(v.string()),
      paymentInstrument: v.optional(v.string()),
      createdSince: v.optional(v.string()),
      createdUntil: v.optional(v.string()),
      offset: v.optional(v.string()),
      limit: v.optional(v.string()),
    }),
  )
  .output(v.array(v.array(DisputeResponseSchema)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDisputes = os
  .route({
    method: 'POST',
    path: '/disputes',
    tags: ['Raise Disputes'],
    summary: 'Raise a dispute',
    description:
      'Raise a dispute for an underlying transaction, providing a dispute type and the amount you want to dispute.\n\nRaising a dispute returns a dispute ID, which you can use to update details about the dispute, provide supporting documentation, close the dispute, or submit the dispute for a chargeback. You can also use the dispute ID to view the status of the dispute.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DisputeRequestSchema)
  .output(DisputeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDisputesDisputeIdAttachments = os
  .route({
    method: 'GET',
    path: '/disputes/{disputeId}/attachments',
    tags: ['Dispute Attachments'],
    summary: 'Get all attachments linked to a raised dispute',
    description: 'Get a list of attachments associated with a dispute ID.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ disputeId: v.string() }))
  .output(v.array(DisputeAttachmentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDisputesDisputeIdAttachments = os
  .route({
    method: 'POST',
    path: '/disputes/{disputeId}/attachments',
    tags: ['Dispute Attachments'],
    summary: 'Add an attachment to a dispute',
    description:
      'Add supporting information as an attachment for the raised dispute. Upload receipts, communication, or any other documentation to support the dispute.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      disputeId: v.string(),
      attachmentType: AttachmentTypeSchema,
      content: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
        ),
      ),
      fileName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/([^\s]+(\.(?i)(jpeg|tiff|pdf))$)/),
          v.minCodePoints(4),
          v.maxCodePoints(17),
        ),
        v.description(
          'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier of the attachment.'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .output(AttachDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDisputesDisputeIdAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/disputes/{disputeId}/attachments/{attachmentId}',
    tags: ['Dispute Attachments'],
    summary: 'Get an attachment',
    description:
      'Search for a single attachment, providing the specific dispute ID and attachment ID.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ disputeId: v.string(), attachmentId: v.string() }))
  .output(DisputeAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDisputesDisputeIdAttachmentsAttachmentId = os
  .route({
    method: 'DELETE',
    path: '/disputes/{disputeId}/attachments/{attachmentId}',
    tags: ['Dispute Attachments'],
    summary: 'Delete attachment from a dispute',
    description:
      'Removes the attachment from the raised dispute. Adyen may keep this file for compliance purposes.',
    successStatus: 204,
    successDescription: 'The attachment was successfully removed',
  })
  .input(v.object({ disputeId: v.string(), attachmentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDisputesId = os
  .route({
    method: 'GET',
    path: '/disputes/{id}',
    tags: ['Raise Disputes'],
    summary: 'Get dispute by ID',
    description: 'Get a raised dispute by ID.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(DisputeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDisputesId = os
  .route({
    method: 'PATCH',
    path: '/disputes/{id}',
    tags: ['Raise Disputes'],
    summary: 'Update a raised dispute',
    description:
      "Update information related to a raised dispute, or change a dispute's status from **draft** to **submitted** or **closed**.\n\n**Note:** Changing the status of a dispute to **submitted** or **closed** is a final action. You cannot make updates to a **submitted** or **closed** dispute. Make sure to upload all supporting attachments using the `POST /disputes/{id}/attachments` endpoint before you submit a dispute. When you update a dispute to **submitted**, Adyen sends the raised dispute to the card scheme for review and acquirer defense. When you update a raised dispute to **closed**, Adyen closes the dispute, and the dispute is no longer eligible for review by the card scheme.",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      cancelledInfo: v.optional(
        v.pipe(
          v.union([CancelledInfoUpdateSchema, v.null()]),
          v.description(
            'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
          ),
        ),
      ),
      duplicateInfo: v.optional(
        v.pipe(
          v.union([PatchableDuplicateInfoSchema, v.null()]),
          v.description(
            'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
          ),
        ),
      ),
      fraudInfo: v.optional(
        v.pipe(
          v.union([PatchableFraudInfoSchema, v.null()]),
          v.description(
            'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
          ),
        ),
      ),
      notAsDescribedInfo: v.optional(
        v.pipe(
          v.union([NotAsDescribedInfoUpdateSchema, v.null()]),
          v.description(
            'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
          ),
        ),
      ),
      notDeliveredInfo: v.optional(
        v.pipe(
          v.union([PatchableNotDeliveredInfoSchema, v.null()]),
          v.description(
            'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
          ),
        ),
      ),
      otherInfo: v.optional(
        v.pipe(
          v.union([PatchableOtherInfoSchema, v.null()]),
          v.description(
            'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.union([DisputeStatusSchema, v.null()]),
          v.description(
            'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
          ),
        ),
      ),
    }),
  )
  .output(DisputeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
