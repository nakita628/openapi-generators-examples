import { os } from '@orpc/server'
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

export const getBroadcasts = os
  .route({
    method: 'GET',
    path: '/broadcasts',
    tags: ['Broadcasts'],
    summary: 'Retrieve a list of broadcasts',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListBroadcastsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBroadcasts = os
  .route({
    method: 'POST',
    path: '/broadcasts',
    tags: ['Broadcasts'],
    summary: 'Create a broadcast',
    successStatus: 201,
  })
  .input(CreateBroadcastOptionsSchema)
  .output(CreateBroadcastResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBroadcastsId = os
  .route({
    method: 'GET',
    path: '/broadcasts/{id}',
    tags: ['Broadcasts'],
    summary: 'Retrieve a single broadcast',
  })
  .input(z.object({ id: z.string() }))
  .output(GetBroadcastResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBroadcastsId = os
  .route({
    method: 'DELETE',
    path: '/broadcasts/{id}',
    tags: ['Broadcasts'],
    summary: 'Remove an existing broadcast that is in the draft status',
  })
  .input(z.object({ id: z.string() }))
  .output(RemoveBroadcastResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBroadcastsId = os
  .route({
    method: 'PATCH',
    path: '/broadcasts/{id}',
    tags: ['Broadcasts'],
    summary: 'Update an existing broadcast',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBroadcastsIdSend = os
  .route({
    method: 'POST',
    path: '/broadcasts/{id}/send',
    tags: ['Broadcasts'],
    summary: 'Send or schedule a broadcast',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBroadcastsIdCancel = os
  .route({
    method: 'POST',
    path: '/broadcasts/{id}/cancel',
    tags: ['Broadcasts'],
    summary: 'Cancel a broadcast',
    description:
      'Cancels a broadcast that is queued or scheduled. Canceling a queued broadcast stops it mid-send; emails already sent are not affected, but no further emails will go out.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(CancelBroadcastResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBroadcastsIdDuplicate = os
  .route({
    method: 'POST',
    path: '/broadcasts/{id}/duplicate',
    tags: ['Broadcasts'],
    summary: 'Duplicate a broadcast',
    description:
      'Creates a new draft broadcast with the same segment, topic, sender, subject, reply-to, preview text, and content as the source. The copy is named after the source with " (copy)" appended, truncated to 70 characters.',
    successStatus: 201,
  })
  .input(z.object({ id: z.uuid() }))
  .output(DuplicateBroadcastResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBroadcastsIdRecipients = os
  .route({
    method: 'GET',
    path: '/broadcasts/{id}/recipients',
    tags: ['Broadcasts'],
    summary: 'Retrieve broadcast recipients',
    description:
      'Retrieve the recipients of a broadcast for a given event type, such as who opened, clicked, or bounced.',
  })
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListBroadcastRecipientsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBroadcastsIdClickedLinks = os
  .route({
    method: 'GET',
    path: '/broadcasts/{id}/clicked-links',
    tags: ['Broadcasts'],
    summary: "Retrieve a broadcast's clicked links",
  })
  .input(
    z.object({
      id: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListBroadcastClickedLinksResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
