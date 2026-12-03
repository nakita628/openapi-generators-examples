import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EpochBlockContentSchema,
  EpochContentArraySchema,
  EpochContentSchema,
  EpochParamContentSchema,
  EpochStakeContentSchema,
  EpochStakePoolContentSchema,
} from '../components'

const t = initTRPC.create()

export const epochsRouter = t.router({
  getEpochsLatest: t.procedure.output(EpochContentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEpochsLatestParameters: t.procedure.output(EpochParamContentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEpochsNumber: t.procedure
    .input(v.object({ number: v.pipe(v.number(), v.integer()) }))
    .output(EpochContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberNext: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
      }),
    )
    .output(EpochContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberPrevious: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
      }),
    )
    .output(EpochContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberStakes: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
      }),
    )
    .output(EpochStakeContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberStakesPoolId: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        pool_id: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
      }),
    )
    .output(EpochStakePoolContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberBlocks: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(EpochBlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberBlocksPoolId: t.procedure
    .input(
      v.object({
        number: v.pipe(v.number(), v.integer()),
        pool_id: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(EpochBlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberParameters: t.procedure
    .input(v.object({ number: v.pipe(v.number(), v.integer()) }))
    .output(EpochParamContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
