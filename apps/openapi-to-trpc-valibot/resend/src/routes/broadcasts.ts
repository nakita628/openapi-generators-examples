import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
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
    .input(v.object({ id: v.string() }))
    .output(GetBroadcastResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBroadcastsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RemoveBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBroadcastsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Name of the broadcast.'))),
        audience_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        segment_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier of the segment this broadcast will be sent to.'),
          ),
        ),
        from: v.optional(v.pipe(v.string(), v.description('The email address of the sender.'))),
        subject: v.optional(v.pipe(v.string(), v.description('The subject line of the email.'))),
        reply_to: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The email addresses to which replies should be sent.'),
          ),
        ),
        preview_text: v.optional(
          v.pipe(v.string(), v.description('The preview text of the email.')),
        ),
        html: v.optional(v.pipe(v.string(), v.description('The HTML version of the message.'))),
        text: v.optional(
          v.pipe(v.string(), v.description('The plain text version of the message.')),
        ),
        topic_id: v.optional(
          v.pipe(v.string(), v.description('The topic ID that the broadcast will be scoped to.')),
        ),
      }),
    )
    .output(UpdateBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdSend: t.procedure
    .input(
      v.object({
        id: v.string(),
        scheduled_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Schedule email to be sent later. The date should be in ISO 8601 format.',
            ),
          ),
        ),
      }),
    )
    .output(SendBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdCancel: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CancelBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdDuplicate: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DuplicateBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsIdRecipients: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        type: v.picklist([
          'sent',
          'delivered',
          'opened',
          'clicked',
          'bounced',
          'complained',
          'unsubscribed',
          'suppressed',
        ]),
        email: v.optional(v.string()),
        bounce_type: v.optional(v.picklist(['permanent', 'transient', 'undetermined'])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListBroadcastRecipientsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsIdClickedLinks: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ListBroadcastClickedLinksResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
