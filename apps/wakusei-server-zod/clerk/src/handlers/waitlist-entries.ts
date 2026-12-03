import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      query: z.string().exactOptional(),
      status: z.enum(['pending', 'invited', 'completed', 'rejected']).exactOptional(),
      order_by: z.string().default('-created_at').exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(WaitlistEntrySchema),
      total_count: z.int().meta({ description: 'Total number of waitlist entries' }),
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
    z.object({
      email_address: z.string().meta({ description: 'The email address to add to the waitlist' }),
      notify: z
        .boolean()
        .nullable()
        .default(true)
        .meta({
          description:
            'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
        })
        .exactOptional(),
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
  .input(z.object({ waitlist_entry_id: z.string() }))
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
    z.object({
      waitlist_entry_id: z.string(),
      ignore_existing: z
        .boolean()
        .nullable()
        .default(false)
        .meta({
          description:
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
        })
        .exactOptional(),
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
  .input(z.object({ waitlist_entry_id: z.string() }))
  .output(WaitlistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
