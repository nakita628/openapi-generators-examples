import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  StatusBuildInfoOutputBodySchema,
  StatusConfigOutputBodySchema,
  StatusFlagsOutputBodySchema,
  StatusRuntimeInfoOutputBodySchema,
  StatusSelfMetricsOutputBodySchema,
  StatusTSDBBlocksOutputBodySchema,
  StatusTSDBOutputBodySchema,
  StatusWALReplayOutputBodySchema,
} from '../components'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatusConfig: t.procedure.output(StatusConfigOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusRuntimeinfo: t.procedure.output(StatusRuntimeInfoOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusBuildinfo: t.procedure.output(StatusBuildInfoOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusFlags: t.procedure.output(StatusFlagsOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusTsdb: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(StatusTSDBOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusTsdbBlocks: t.procedure.output(StatusTSDBBlocksOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusWalreplay: t.procedure.output(StatusWALReplayOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusSelfMetrics: t.procedure
    .input(z.object({ metric_name_pattern: z.string().exactOptional() }))
    .output(StatusSelfMetricsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
