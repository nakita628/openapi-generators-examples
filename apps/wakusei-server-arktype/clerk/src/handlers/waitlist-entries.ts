import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, WaitlistEntrySchema } from '../components'

export const getWaitlistEntries = os
  .route({
    method: 'GET',
    path: '/waitlist_entries',
    tags: ['Waitlist Entries'],
    summary: 'List all waitlist entries',
    description:
      'Retrieve a list of waitlist entries for the instance.\nEntries are ordered by creation date in descending order by default.\nSupports filtering by email address or status and pagination with limit and offset parameters.',
    successDescription: 'List of waitlist entries',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'query?': type('string'),
      'status?': type("'pending' | 'invited' | 'completed' | 'rejected'"),
      'order_by?': type('string'),
    }),
  )
  .output(
    type({
      data: type(WaitlistEntrySchema).array(),
      total_count: type('number.integer').describe('Total number of waitlist entries'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWaitlistEntries = os
  .route({
    method: 'POST',
    path: '/waitlist_entries',
    tags: ['Waitlist Entries'],
    summary: 'Create a waitlist entry',
    description:
      'Creates a new waitlist entry for the given email address.\nIf the email address is already on the waitlist, no new entry will be created and the existing waitlist entry will be returned.',
    successDescription: 'A Waitlist Entry',
  })
  .input(
    type({
      email_address: type('string').describe('The email address to add to the waitlist'),
      'notify?': type('boolean | null').describe(
        'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
      ),
    }),
  )
  .output(WaitlistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWaitlistEntriesWaitlistEntryId = os
  .route({
    method: 'DELETE',
    path: '/waitlist_entries/{waitlist_entry_id}',
    tags: ['Waitlist Entries'],
    summary: 'Delete a pending waitlist entry',
    description: 'Delete a pending waitlist entry.',
    successDescription: 'Deleted Object',
  })
  .input(type({ waitlist_entry_id: type('string') }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWaitlistEntriesWaitlistEntryIdInvite = os
  .route({
    method: 'POST',
    path: '/waitlist_entries/{waitlist_entry_id}/invite',
    tags: ['Waitlist Entries'],
    summary: 'Invite a waitlist entry',
    description: 'Send an invite to the email address in a waitlist entry.',
    successDescription: 'A Waitlist Entry',
  })
  .input(
    type({
      waitlist_entry_id: type('string'),
      'ignore_existing?': type('boolean | null').describe(
        "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
      ),
    }),
  )
  .output(WaitlistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWaitlistEntriesWaitlistEntryIdReject = os
  .route({
    method: 'POST',
    path: '/waitlist_entries/{waitlist_entry_id}/reject',
    tags: ['Waitlist Entries'],
    summary: 'Reject a waitlist entry',
    description: 'Reject a waitlist entry.',
    successDescription: 'A Waitlist Entry',
  })
  .input(type({ waitlist_entry_id: type('string') }))
  .output(WaitlistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
