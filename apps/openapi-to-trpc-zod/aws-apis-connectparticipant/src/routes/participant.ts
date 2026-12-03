import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArtifactIdSchema,
  ChatItemIdSchema,
  CompleteAttachmentUploadResponseSchema,
  ConnectionTypeSchema,
  CreateParticipantConnectionResponseSchema,
  DisconnectParticipantResponseSchema,
  GetAttachmentResponseSchema,
  GetTranscriptResponseSchema,
  InstantSchema,
  MostRecentSchema,
  SendEventResponseSchema,
  SendMessageResponseSchema,
  StartAttachmentUploadResponseSchema,
} from '../components'

const t = initTRPC.create()

export const participantRouter = t.router({
  postParticipantCompleteAttachmentUploadXAmzBearer: t.procedure
    .input(
      z.object({
        AttachmentIds: z
          .array(ArtifactIdSchema)
          .length(1)
          .meta({ description: 'A list of unique identifiers for the attachments.' }),
        ClientToken: z
          .string()
          .min(1)
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      }),
    )
    .output(CompleteAttachmentUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParticipantConnectionXAmzBearer: t.procedure
    .input(
      z.object({
        Type: z
          .array(ConnectionTypeSchema)
          .min(1)
          .meta({
            description:
              'Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.',
          })
          .exactOptional(),
        ConnectParticipant: z
          .boolean()
          .meta({
            description:
              'Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateParticipantConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParticipantDisconnectXAmzBearer: t.procedure
    .input(
      z.object({
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(DisconnectParticipantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParticipantAttachmentXAmzBearer: t.procedure
    .input(
      z.object({
        AttachmentId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'A unique identifier for the attachment.' }),
      }),
    )
    .output(GetAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParticipantTranscriptXAmzBearer: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The contactId from the current contact chain for which transcript is needed.',
          })
          .exactOptional(),
        ScanDirection: z
          .enum(['FORWARD', 'BACKWARD'])
          .meta({
            description:
              'The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ',
          })
          .exactOptional(),
        SortOrder: z
          .enum(['DESCENDING', 'ASCENDING'])
          .meta({ description: 'The sort order for the records. Default: DESCENDING.' })
          .exactOptional(),
        StartPosition: z
          .object({
            Id: z
              .intersection(
                ChatItemIdSchema,
                z.any().meta({ description: 'The ID of the message or event where to start. ' }),
              )
              .exactOptional(),
            AbsoluteTime: z
              .intersection(
                InstantSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The time in ISO format where to start.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
                  }),
              )
              .exactOptional(),
            MostRecent: z
              .intersection(
                MostRecentSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The start position of the most recent message where you want to start. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
          })
          .exactOptional(),
      }),
    )
    .output(GetTranscriptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParticipantEventXAmzBearer: t.procedure
    .input(
      z.object({
        ContentType: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              '<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>',
          }),
        Content: z
          .string()
          .min(1)
          .max(16384)
          .meta({
            description:
              '<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: "{\\"messageId\\":\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\"}"</p>',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(SendEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParticipantMessageXAmzBearer: t.procedure
    .input(
      z.object({
        ContentType: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
          }),
        Content: z
          .string()
          .min(1)
          .max(16384)
          .meta({
            description:
              '<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(SendMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParticipantStartAttachmentUploadXAmzBearer: t.procedure
    .input(
      z.object({
        ContentType: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
          }),
        AttachmentSizeInBytes: z
          .int()
          .min(1)
          .meta({ description: 'The size of the attachment in bytes.' }),
        AttachmentName: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'A case-sensitive name of the attachment being uploaded.' }),
        ClientToken: z
          .string()
          .min(1)
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      }),
    )
    .output(StartAttachmentUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
