import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlockContentAddressesSchema,
  BlockContentArraySchema,
  BlockContentSchema,
  BlockContentTxsCborSchema,
  BlockContentTxsSchema,
} from '../components'

const t = initTRPC.create()

export const blocksRouter = t.router({
  getBlocksLatest: t.procedure.output(BlockContentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBlocksLatestTxs: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(BlockContentTxsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksLatestTxsCbor: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(BlockContentTxsCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumber: t.procedure
    .input(z.object({ hash_or_number: z.string() }))
    .output(BlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberNext: t.procedure
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
      }),
    )
    .output(BlockContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberPrevious: t.procedure
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
      }),
    )
    .output(BlockContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksSlotSlotNumber: t.procedure
    .input(z.object({ slot_number: z.int() }))
    .output(BlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksEpochEpochNumberSlotSlotNumber: t.procedure
    .input(z.object({ epoch_number: z.int(), slot_number: z.int() }))
    .output(BlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberTxs: t.procedure
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(BlockContentTxsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberTxsCbor: t.procedure
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(BlockContentTxsCborSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocksHashOrNumberAddresses: t.procedure
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
      }),
    )
    .output(BlockContentAddressesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
