import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
  .input(type({ id: type('string') }))
  .output(GetBroadcastResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBroadcastsId = os
  .route({
    method: 'DELETE',
    path: '/broadcasts/{id}',
    tags: ['Broadcasts'],
    summary: 'Remove an existing broadcast that is in the draft status',
  })
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'name?': type('string').describe('Name of the broadcast.'),
      'audience_id?': type('string').describe(
        'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
      ),
      'segment_id?': type('string').describe(
        'Unique identifier of the segment this broadcast will be sent to.',
      ),
      'from?': type('string').describe('The email address of the sender.'),
      'subject?': type('string').describe('The subject line of the email.'),
      'reply_to?': type('string[]').describe(
        'The email addresses to which replies should be sent.',
      ),
      'preview_text?': type('string').describe('The preview text of the email.'),
      'html?': type('string').describe('The HTML version of the message.'),
      'text?': type('string').describe('The plain text version of the message.'),
      'topic_id?': type('string').describe('The topic ID that the broadcast will be scoped to.'),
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
    type({
      id: type('string'),
      'scheduled_at?': type('string').describe(
        'Schedule email to be sent later. The date should be in ISO 8601 format.',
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      type: type(
        "'sent' | 'delivered' | 'opened' | 'clicked' | 'bounced' | 'complained' | 'unsubscribed' | 'suppressed'",
      ),
      'email?': type('string'),
      'bounce_type?': type("'permanent' | 'transient' | 'undetermined'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
    type({
      id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
    }),
  )
  .output(ListBroadcastClickedLinksResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
