import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        status: z.string().exactOptional(),
        paymentInstrument: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        createdUntil: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        limit: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.array(DisputeResponseSchema)))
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
    .input(z.object({ disputeId: z.string() }))
    .output(z.array(DisputeAttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisputesDisputeIdAttachments: t.procedure
    .input(
      z.object({
        disputeId: z.string(),
        attachmentType: AttachmentTypeSchema.meta({
          description:
            'The type of information contained in the attachment: **receipt**, **correspondence**, **other**.',
        }),
        content: z
          .string()
          .min(1)
          .meta({
            description:
              'The content of the image. An attachment must be base64-encoded data. Make sure that all base64-encoded data strings are generated without line breaks or "wrapping". For example, do not use `Base64.NO_WRAP` in Java, or its equivalent in other languages. Newline characters at the end of the base64-encoded data string will also result in a malformed input error.',
          }),
        fileName: z
          .string()
          .regex(/([^\s]+(\.(?i)(jpeg|tiff|pdf))$)/)
          .min(4)
          .max(17)
          .meta({
            description:
              'The name of the attachment, including its filename extension. Supported filename extensions: **jpeg**, **pdf**, **tiff**.',
          }),
        id: z
          .string()
          .meta({ description: 'The unique identifier of the attachment.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(AttachDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesDisputeIdAttachmentsAttachmentId: t.procedure
    .input(z.object({ disputeId: z.string(), attachmentId: z.string() }))
    .output(DisputeAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDisputesDisputeIdAttachmentsAttachmentId: t.procedure
    .input(z.object({ disputeId: z.string(), attachmentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDisputesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DisputeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDisputesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        cancelledInfo: z
          .xor([CancelledInfoUpdateSchema, z.null()])
          .meta({
            description:
              'Additional information for raising a dispute of `type` **cancelled**. Required for disputes of `type` **cancelled**.',
          })
          .exactOptional(),
        duplicateInfo: z
          .xor([PatchableDuplicateInfoSchema, z.null()])
          .meta({
            description:
              'Additional information for raising a dispute of `type` **duplicate**. Required for disputes of `type` **duplicate**.',
          })
          .exactOptional(),
        fraudInfo: z
          .xor([PatchableFraudInfoSchema, z.null()])
          .meta({
            description:
              'Additional information for raising a dispute of `type` **fraud**. Required for disputes of `type` **fraud**.',
          })
          .exactOptional(),
        notAsDescribedInfo: z
          .xor([NotAsDescribedInfoUpdateSchema, z.null()])
          .meta({
            description:
              'Additional information for raising a dispute of `type` **notAsDescribed**. Required for disputes of `type` **notAsDescribed**.',
          })
          .exactOptional(),
        notDeliveredInfo: z
          .xor([PatchableNotDeliveredInfoSchema, z.null()])
          .meta({
            description:
              'Additional information for raising a dispute of `type` **notDelivered**. Required for disputes of `type` **notDelivered**.',
          })
          .exactOptional(),
        otherInfo: z
          .xor([PatchableOtherInfoSchema, z.null()])
          .meta({
            description:
              'Additional information for raising a dispute of `type` **other**. Required for disputes of `type` **other**.\n\n**Note:** The **other** dispute `type` is deprecated. Do not create or submit any disputes for this dispute `type`.',
          })
          .exactOptional(),
        status: z
          .xor([DisputeStatusSchema, z.null()])
          .meta({
            description:
              'The current status of the dispute.\n\nWhen you create a dispute, you can only set the `status` to **draft**. When you update a dispute, you can set the `status` to **submitted** or **closed**.\n\nPossible values: **draft**, **submitted**, **closed**, **won**, **chargeback**, **secondPresentment**.',
          })
          .exactOptional(),
      }),
    )
    .output(DisputeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
