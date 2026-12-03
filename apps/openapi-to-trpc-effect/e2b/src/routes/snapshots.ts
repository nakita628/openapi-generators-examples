import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SnapshotInfoSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  getSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter snapshots by source sandbox ID' }),
          ),
          name: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SnapshotInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
