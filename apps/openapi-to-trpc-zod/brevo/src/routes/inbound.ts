import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const inboundRouter = t.router({
  getInboundEvents: t.procedure
    .input(
      z.object({
        sender: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(500n))
          .default(100n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        events: z
          .array(
            z.object({
              date: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date when email was received on SMTP relay' }),
              recipient: z.email().meta({ description: 'Recipient’s email address' }),
              sender: z.email().meta({ description: 'Sender’s email address' }),
              uuid: z
                .uuid()
                .meta({ description: 'UUID that can be used to fetch additional data' }),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundEventsUuid: t.procedure
    .input(z.object({ uuid: z.string() }))
    .output(
      z.object({
        attachments: z
          .array(
            z.object({
              contentId: z
                .string()
                .meta({ description: 'value of the Content-ID header of the attachment.' })
                .exactOptional(),
              contentLength: z
                .int()
                .meta({ description: 'size of the attachment in bytes' })
                .exactOptional(),
              contentType: z
                .string()
                .meta({ description: 'value of the Content-Type header of the attachment' })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    'filename specified in the Content-Disposition header of the attachment',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'List of attachments of the email. This will be present only after the processing is done.',
          })
          .exactOptional(),
        deliveredAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Date when email was delivered successfully to the client’s webhook',
          })
          .exactOptional(),
        logs: z
          .array(
            z.object({
              date: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Date of the event' })
                .exactOptional(),
              type: z
                .enum(['received', 'processed', 'webhookFailed', 'webhookDelivered'])
                .meta({ description: 'Type of the event' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'List of events/logs that describe the lifecycle of the email on the Brevo platform',
          })
          .exactOptional(),
        messageId: z
          .string()
          .meta({
            description:
              'Value of the Message-ID header. This will be present only after the processing is done.',
          })
          .exactOptional(),
        receivedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Date when email was received on SMTP relay',
            examples: ['2019-05-25T11:53:26Z'],
          })
          .exactOptional(),
        recipient: z.email().meta({ description: 'Recipient’s email address' }).exactOptional(),
        sender: z.email().meta({ description: 'Sender’s email address' }).exactOptional(),
        subject: z
          .string()
          .meta({
            description:
              'Value of the Subject header. This will be present only after the processing is done.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundAttachmentsDownloadToken: t.procedure
    .input(z.object({ downloadToken: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
