import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ number: z.int() }))
    .output(EpochContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberNext: t.procedure
    .input(
      z.object({
        number: z.int(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
      }),
    )
    .output(EpochContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberPrevious: t.procedure
    .input(
      z.object({
        number: z.int(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
      }),
    )
    .output(EpochContentArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberStakes: t.procedure
    .input(
      z.object({
        number: z.int(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
      }),
    )
    .output(EpochStakeContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberStakesPoolId: t.procedure
    .input(
      z.object({
        number: z.int(),
        pool_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
      }),
    )
    .output(EpochStakePoolContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberBlocks: t.procedure
    .input(
      z.object({
        number: z.int(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(EpochBlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberBlocksPoolId: t.procedure
    .input(
      z.object({
        number: z.int(),
        pool_id: z.string(),
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(EpochBlockContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberParameters: t.procedure
    .input(z.object({ number: z.int() }))
    .output(EpochParamContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
