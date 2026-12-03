import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HistoryRecordSchema, HistoryRecordsSchema, ItemSchema, ItemsSchema } from '../components'

const t = initTRPC.create()

export const ItemsRouter = t.router({
  getItems: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        unitdp: z.int().exactOptional(),
      }),
    )
    .output(ItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItems: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        unitdp: z.int().exactOptional(),
        Items: z.array(ItemSchema).exactOptional(),
      }),
    )
    .output(ItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItems: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        unitdp: z.int().exactOptional(),
        Items: z.array(ItemSchema).exactOptional(),
      }),
    )
    .output(ItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemID: t.procedure
    .input(z.object({ ItemID: z.uuid(), unitdp: z.int().exactOptional() }))
    .output(ItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemID: t.procedure
    .input(
      z.object({
        ItemID: z.uuid(),
        unitdp: z.int().exactOptional(),
        Items: z.array(ItemSchema).exactOptional(),
      }),
    )
    .output(ItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemID: t.procedure.input(z.object({ ItemID: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItemsItemIDHistory: t.procedure
    .input(z.object({ ItemID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemsItemIDHistory: t.procedure
    .input(
      z.object({ ItemID: z.uuid(), HistoryRecords: z.array(HistoryRecordSchema).exactOptional() }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
