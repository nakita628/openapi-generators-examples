import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptyObjectSchema,
  PoolBlocksSchema,
  PoolDelegatorsSchema,
  PoolHistorySchema,
  PoolListExtendedSchema,
  PoolListRetireSchema,
  PoolListSchema,
  PoolMetadataSchema,
  PoolRelaysSchema,
  PoolSchema,
  PoolUpdatesSchema,
  PoolVotesSchema,
} from '../components'

const t = initTRPC.create()

export const poolsRouter = t.router({
  getPools: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(PoolListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsExtended: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(PoolListExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsRetired: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(PoolListRetireSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsRetiring: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(PoolListRetireSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolId: t.procedure
    .input(v.object({ pool_id: v.string() }))
    .output(PoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdHistory: t.procedure
    .input(
      v.object({
        pool_id: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(PoolHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdMetadata: t.procedure
    .input(v.object({ pool_id: v.string() }))
    .output(v.union([PoolMetadataSchema, EmptyObjectSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdRelays: t.procedure
    .input(v.object({ pool_id: v.string() }))
    .output(PoolRelaysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdDelegators: t.procedure
    .input(
      v.object({
        pool_id: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(PoolDelegatorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdBlocks: t.procedure
    .input(
      v.object({
        pool_id: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(PoolBlocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdUpdates: t.procedure
    .input(
      v.object({
        pool_id: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(PoolUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdVotes: t.procedure
    .input(
      v.object({
        pool_id: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(PoolVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
