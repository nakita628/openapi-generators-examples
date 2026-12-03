import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CancelBroadcastResponseSuccessSchema,
  CreateBroadcastOptionsSchema,
  CreateBroadcastResponseSuccessSchema,
  DuplicateBroadcastResponseSuccessSchema,
  GetBroadcastResponseSuccessSchema,
  ListBroadcastClickedLinksResponseSuccessSchema,
  ListBroadcastRecipientsResponseSuccessSchema,
  ListBroadcastsResponseSuccessSchema,
  RemoveBroadcastResponseSuccessSchema,
  SendBroadcastResponseSuccessSchema,
  UpdateBroadcastResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const broadcastsRouter = t.router({
  getBroadcasts: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListBroadcastsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcasts: t.procedure
    .input(CreateBroadcastOptionsSchema)
    .output(CreateBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetBroadcastResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBroadcastsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RemoveBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBroadcastsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'Name of the broadcast.' }).exactOptional(),
        audience_id: z
          .string()
          .meta({
            description:
              'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
            deprecated: true,
          })
          .exactOptional(),
        segment_id: z
          .string()
          .meta({ description: 'Unique identifier of the segment this broadcast will be sent to.' })
          .exactOptional(),
        from: z.string().meta({ description: 'The email address of the sender.' }).exactOptional(),
        subject: z.string().meta({ description: 'The subject line of the email.' }).exactOptional(),
        reply_to: z
          .array(z.string())
          .meta({ description: 'The email addresses to which replies should be sent.' })
          .exactOptional(),
        preview_text: z
          .string()
          .meta({ description: 'The preview text of the email.' })
          .exactOptional(),
        html: z.string().meta({ description: 'The HTML version of the message.' }).exactOptional(),
        text: z
          .string()
          .meta({ description: 'The plain text version of the message.' })
          .exactOptional(),
        topic_id: z
          .string()
          .meta({ description: 'The topic ID that the broadcast will be scoped to.' })
          .exactOptional(),
      }),
    )
    .output(UpdateBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdSend: t.procedure
    .input(
      z.object({
        id: z.string(),
        scheduled_at: z
          .string()
          .meta({
            description: 'Schedule email to be sent later. The date should be in ISO 8601 format.',
          })
          .exactOptional(),
      }),
    )
    .output(SendBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdCancel: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CancelBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdDuplicate: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DuplicateBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsIdRecipients: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        type: z.enum([
          'sent',
          'delivered',
          'opened',
          'clicked',
          'bounced',
          'complained',
          'unsubscribed',
          'suppressed',
        ]),
        email: z.string().exactOptional(),
        bounce_type: z.enum(['permanent', 'transient', 'undetermined']).exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListBroadcastRecipientsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsIdClickedLinks: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListBroadcastClickedLinksResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
