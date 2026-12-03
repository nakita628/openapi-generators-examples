import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, WaitlistEntrySchema } from '../components'

const t = initTRPC.create()

export const waitlistEntriesRouter = t.router({
  getWaitlistEntries: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntries: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWaitlistEntriesWaitlistEntryId: t.procedure
    .input(z.object({ waitlist_entry_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntriesWaitlistEntryIdInvite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntriesWaitlistEntryIdReject: t.procedure
    .input(z.object({ waitlist_entry_id: z.string() }))
    .output(WaitlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
