import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const disputesRouter = t.router({
  getDisputes: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.string(),
          paymentInstrument: v.string(),
          createdSince: v.string(),
          createdUntil: v.string(),
          offset: v.string(),
          limit: v.string(),
        }),
      ),
    )
    .output(v.array(v.array(DisputeResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisputes: t.procedure
    .input(DisputeRequestSchema)
    .output(DisputeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesDisputeIdAttachments: t.procedure
    .input(v.object({ disputeId: v.string() }))
    .output(v.array(DisputeAttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisputesDisputeIdAttachments: t.procedure
    .input(
      v.object({
        disputeId: v.string(),
        attachmentType: v.pipe(
          AttachmentTypeSchema,
          v.description(
            'The type of information contained in the attachment: **receipt**, **correspondence**, **other**.',
          ),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesDisputeIdAttachmentsAttachmentId: t.procedure
    .input(v.object({ disputeId: v.string(), attachmentId: v.string() }))
    .output(DisputeAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDisputesDisputeIdAttachmentsAttachmentId: t.procedure
    .input(v.object({ disputeId: v.string(), attachmentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DisputeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDisputesId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
