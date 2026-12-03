import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HistoryRecordSchema, HistoryRecordsSchema, ItemSchema, ItemsSchema } from '../components'

const t = initTRPC.create()

export const ItemsRouter = t.router({
  getItems: t.procedure
    .input(
      v.partial(
        v.object({ where: v.string(), order: v.string(), unitdp: v.pipe(v.number(), v.integer()) }),
      ),
    )
    .output(ItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItems: t.procedure
    .input(
      v.object({
        summarizeErrors: v.optional(v.boolean(), false),
        unitdp: v.optional(v.pipe(v.number(), v.integer())),
        Items: v.optional(v.array(ItemSchema)),
      }),
    )
    .output(ItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItems: t.procedure
    .input(
      v.object({
        summarizeErrors: v.optional(v.boolean(), false),
        unitdp: v.optional(v.pipe(v.number(), v.integer())),
        Items: v.optional(v.array(ItemSchema)),
      }),
    )
    .output(ItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemID: t.procedure
    .input(
      v.object({
        ItemID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        unitdp: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemID: t.procedure
    .input(
      v.object({
        ItemID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        unitdp: v.optional(v.pipe(v.number(), v.integer())),
        Items: v.optional(v.array(ItemSchema)),
      }),
    )
    .output(ItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemID: t.procedure
    .input(
      v.object({
        ItemID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIDHistory: t.procedure
    .input(
      v.object({
        ItemID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemsItemIDHistory: t.procedure
    .input(
      v.object({
        ItemID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        HistoryRecords: v.optional(v.array(HistoryRecordSchema)),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
