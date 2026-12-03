import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      query: v.optional(v.string()),
      status: v.optional(v.picklist(['pending', 'invited', 'completed', 'rejected'])),
      order_by: v.optional(v.optional(v.string(), '-created_at')),
    }),
  )
  .output(
    v.object({
      data: v.array(WaitlistEntrySchema),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of waitlist entries'),
      ),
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
    v.object({
      email_address: v.pipe(v.string(), v.description('The email address to add to the waitlist')),
      notify: v.pipe(
        v.optional(v.nullable(v.boolean()), true),
        v.description(
          'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
        ),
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
  .input(v.object({ waitlist_entry_id: v.string() }))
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
    v.object({
      waitlist_entry_id: v.string(),
      ignore_existing: v.optional(
        v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          ),
        ),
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
  .input(v.object({ waitlist_entry_id: v.string() }))
  .output(WaitlistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
