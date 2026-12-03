import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreatedResultSchema,
  ItemCreateBodySchema,
  ItemSchema,
  ItemSummarySchema,
  ItemUpdateBodySchema,
} from '../components'

const t = initTRPC.create()

export const itemRouter = t.router({
  getItemGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          label: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          like: Schema.optionalKey(Schema.Literals([0, 1])),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemInFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folders: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemFindByUrl: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ItemSummarySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemGetOtp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          otp_code: Schema.optionalKey(Schema.String),
          expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          item_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          algorithm: Schema.optionalKey(Schema.Literals(['sha1', 'sha256', 'sha512'])),
          digits: Schema.optionalKey(Schema.Literals([6, 8])),
          period: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(86400),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(200))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Cursor to store and send as `since` on the next call.',
            }),
          ),
          has_more: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'More changes are waiting: call again with the returned cursor.',
            }),
          ),
          full_sync_required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
            }),
          ),
          changed: Schema.optionalKey(Schema.Array(ItemSchema)),
          removed: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                revision_changed_at: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix UTC timestamp in seconds of the winning journal revision.',
                  }),
                ),
                reason: Schema.optionalKey(
                  Schema.Literals(['deleted', 'purged', 'out_of_scope']).annotate({
                    description:
                      'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemAllTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ItemCreateBodySchema))
    .output(Schema.toStandardSchemaV1(CreatedResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ItemUpdateBodySchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.Boolean),
          message: Schema.optionalKey(Schema.String),
          item_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          revision: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Revision of the item after the update',
            }),
          ),
          revision_changed_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          revision: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(4294967295),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.Boolean),
          message: Schema.optionalKey(Schema.String),
          item_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          revision: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Deletion revision exposed by item/changes',
            }),
          ),
          revision_changed_at: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Unix UTC timestamp paired with the deletion revision',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
