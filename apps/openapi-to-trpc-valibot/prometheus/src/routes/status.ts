import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ metric_name_pattern: v.string() })))
    .output(StatusSelfMetricsOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
