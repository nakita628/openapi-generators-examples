import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, WaitlistEntrySchema } from '../components'

const t = initTRPC.create()

export const waitlistEntriesRouter = t.router({
  getWaitlistEntries: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        query: v.optional(v.string()),
        status: v.optional(v.picklist(['pending', 'invited', 'completed', 'rejected'])),
        order_by: v.optional(v.string(), '-created_at'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntries: t.procedure
    .input(
      v.object({
        email_address: v.pipe(
          v.string(),
          v.description('The email address to add to the waitlist'),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
      }),
    )
    .output(WaitlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWaitlistEntriesWaitlistEntryId: t.procedure
    .input(v.object({ waitlist_entry_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntriesWaitlistEntryIdInvite: t.procedure
    .input(
      v.object({
        waitlist_entry_id: v.string(),
        ignore_existing: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          ),
        ),
      }),
    )
    .output(WaitlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntriesWaitlistEntryIdReject: t.procedure
    .input(v.object({ waitlist_entry_id: v.string() }))
    .output(WaitlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
