import { os } from '@orpc/server'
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

export const getBroadcasts = os
  .route({
    method: 'GET',
    path: '/broadcasts',
    tags: ['Broadcasts'],
    summary: 'Retrieve a list of broadcasts',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(GetBroadcastResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBroadcastsId = os
  .route({
    method: 'DELETE',
    path: '/broadcasts/{id}',
    tags: ['Broadcasts'],
    summary: 'Remove an existing broadcast that is in the draft status',
  })
  .input(v.object({ id: v.string() }))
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
      preview_text: v.optional(v.pipe(v.string(), v.description('The preview text of the email.'))),
      html: v.optional(v.pipe(v.string(), v.description('The HTML version of the message.'))),
      text: v.optional(v.pipe(v.string(), v.description('The plain text version of the message.'))),
      topic_id: v.optional(
        v.pipe(v.string(), v.description('The topic ID that the broadcast will be scoped to.')),
      ),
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
    v.object({
      id: v.string(),
      scheduled_at: v.optional(
        v.pipe(
          v.string(),
          v.description('Schedule email to be sent later. The date should be in ISO 8601 format.'),
        ),
      ),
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
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListBroadcastClickedLinksResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
