import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.int().exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        like: z.union([z.literal(0), z.literal(1)]).exactOptional(),
        limit: z.int().min(0).max(500).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(ItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemInFolders: t.procedure
    .input(
      z.object({
        folders: z.string(),
        limit: z.int().min(0).max(500).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(ItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemFindByUrl: t.procedure
    .input(z.object({ url: z.string() }))
    .output(z.array(ItemSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemGetOtp: t.procedure
    .input(z.object({ id: z.int() }))
    .output(
      z.object({
        otp_code: z.string().exactOptional(),
        expires_in: z.int().exactOptional(),
        item_id: z.int().exactOptional(),
        algorithm: z.enum(['sha1', 'sha256', 'sha512']).exactOptional(),
        digits: z.union([z.literal(6), z.literal(8)]).exactOptional(),
        period: z.int().min(1).max(86400).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemChanges: t.procedure
    .input(
      z.object({
        since: z.int().min(0),
        limit: z.int().min(1).max(1000).default(200).exactOptional(),
      }),
    )
    .output(
      z.object({
        cursor: z
          .int()
          .meta({ description: 'Cursor to store and send as `since` on the next call.' })
          .exactOptional(),
        has_more: z
          .boolean()
          .meta({ description: 'More changes are waiting: call again with the returned cursor.' })
          .exactOptional(),
        full_sync_required: z
          .boolean()
          .meta({
            description:
              'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
          })
          .exactOptional(),
        changed: z.array(ItemSchema).exactOptional(),
        removed: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              revision: z.int().exactOptional(),
              revision_changed_at: z
                .int()
                .meta({
                  description: 'Unix UTC timestamp in seconds of the winning journal revision.',
                })
                .exactOptional(),
              reason: z
                .enum(['deleted', 'purged', 'out_of_scope'])
                .meta({
                  description:
                    'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemAllTags: t.procedure.output(z.array(z.string())).query(() => {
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
      z.object({
        error: z.boolean().exactOptional(),
        message: z.string().exactOptional(),
        item_id: z.int().exactOptional(),
        revision: z
          .int()
          .meta({ description: 'Revision of the item after the update' })
          .exactOptional(),
        revision_changed_at: z
          .int()
          .nullable()
          .meta({
            description:
              'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemDelete: t.procedure
    .input(
      z.object({ id: z.int().min(1), revision: z.int().min(0).max(4294967295).exactOptional() }),
    )
    .output(
      z.object({
        error: z.boolean().exactOptional(),
        message: z.string().exactOptional(),
        item_id: z.int().exactOptional(),
        revision: z
          .int()
          .meta({ description: 'Deletion revision exposed by item/changes' })
          .exactOptional(),
        revision_changed_at: z
          .int()
          .nullable()
          .meta({ description: 'Unix UTC timestamp paired with the deletion revision' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
