import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsExtended: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolListExtendedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsRetired: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolListRetireSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsRetiring: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolListRetireSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolId: t.procedure
    .input(z.object({ pool_id: z.string() }))
    .output(PoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdHistory: t.procedure
    .input(
      z.object({
        pool_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdMetadata: t.procedure
    .input(z.object({ pool_id: z.string() }))
    .output(z.union([PoolMetadataSchema, EmptyObjectSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdRelays: t.procedure
    .input(z.object({ pool_id: z.string() }))
    .output(PoolRelaysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdDelegators: t.procedure
    .input(
      z.object({
        pool_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolDelegatorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdBlocks: t.procedure
    .input(
      z.object({
        pool_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolBlocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdUpdates: t.procedure
    .input(
      z.object({
        pool_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolIdVotes: t.procedure
    .input(
      z.object({
        pool_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
