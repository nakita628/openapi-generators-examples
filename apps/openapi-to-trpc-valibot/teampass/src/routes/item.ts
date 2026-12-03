import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.integer()),
          label: v.string(),
          description: v.string(),
          like: v.union([v.literal(0), v.literal(1)]),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
        }),
      ),
    )
    .output(v.array(ItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemInFolders: t.procedure
    .input(
      v.object({
        folders: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500))),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(v.array(ItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemFindByUrl: t.procedure
    .input(v.object({ url: v.string() }))
    .output(v.array(ItemSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemGetOtp: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          otp_code: v.string(),
          expires_in: v.pipe(v.number(), v.integer()),
          item_id: v.pipe(v.number(), v.integer()),
          algorithm: v.picklist(['sha1', 'sha256', 'sha512']),
          digits: v.union([v.literal(6), v.literal(8)]),
          period: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemChanges: t.procedure
    .input(
      v.object({
        since: v.pipe(v.number(), v.integer(), v.minValue(0)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 200),
      }),
    )
    .output(
      v.partial(
        v.object({
          cursor: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Cursor to store and send as `since` on the next call.'),
          ),
          has_more: v.pipe(
            v.boolean(),
            v.description('More changes are waiting: call again with the returned cursor.'),
          ),
          full_sync_required: v.pipe(
            v.boolean(),
            v.description(
              'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
            ),
          ),
          changed: v.array(ItemSchema),
          removed: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                revision: v.pipe(v.number(), v.integer()),
                revision_changed_at: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unix UTC timestamp in seconds of the winning journal revision.'),
                ),
                reason: v.pipe(
                  v.picklist(['deleted', 'purged', 'out_of_scope']),
                  v.description(
                    'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
                  ),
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
  getItemAllTags: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postItemCreate: t.procedure
    .input(ItemCreateBodySchema)
    .output(CreatedResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemUpdate: t.procedure
    .input(ItemUpdateBodySchema)
    .output(
      v.partial(
        v.object({
          error: v.boolean(),
          message: v.string(),
          item_id: v.pipe(v.number(), v.integer()),
          revision: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Revision of the item after the update'),
          ),
          revision_changed_at: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(1)),
        revision: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          error: v.boolean(),
          message: v.string(),
          item_id: v.pipe(v.number(), v.integer()),
          revision: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Deletion revision exposed by item/changes'),
          ),
          revision_changed_at: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Unix UTC timestamp paired with the deletion revision'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
