import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DeletedObjectSchema, WaitlistEntrySchema } from '../components'

const t = initTRPC.create()

export const waitlistEntriesRouter = t.router({
  getWaitlistEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          query: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'invited', 'completed', 'rejected']),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-created_at'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(WaitlistEntrySchema),
          total_count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of waitlist entries',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address: Schema.String.annotate({
            description: 'The email address to add to the waitlist',
          }),
          notify: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({
              description:
                'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WaitlistEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWaitlistEntriesWaitlistEntryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ waitlist_entry_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntriesWaitlistEntryIdInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          waitlist_entry_id: Schema.String,
          ignore_existing: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WaitlistEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntriesWaitlistEntryIdReject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ waitlist_entry_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WaitlistEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
