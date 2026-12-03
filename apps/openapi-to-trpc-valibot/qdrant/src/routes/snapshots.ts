import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SnapshotDescriptionSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  getSnapshots: t.procedure
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(v.array(SnapshotDescriptionSchema)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshots: t.procedure
    .input(v.partial(v.object({ wait: v.boolean() })))
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: SnapshotDescriptionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotsSnapshotName: t.procedure.input(v.object({ snapshot_name: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSnapshotsSnapshotName: t.procedure
    .input(v.object({ snapshot_name: v.string(), wait: v.optional(v.boolean()) }))
    .output(
      v.partial(
        v.object({
          time: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          result: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
