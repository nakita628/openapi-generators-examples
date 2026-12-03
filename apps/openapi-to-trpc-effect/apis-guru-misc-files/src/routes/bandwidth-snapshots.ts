import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BandwidthSnapshotEntitySchema } from '../components'

const t = initTRPC.create()

export const bandwidthSnapshotsRouter = t.router({
  getBandwidthSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort_by: Schema.optionalKey(Schema.Struct({})),
          filter: Schema.optionalKey(Schema.Struct({})),
          filter_gt: Schema.optionalKey(Schema.Struct({})),
          filter_gteq: Schema.optionalKey(Schema.Struct({})),
          filter_like: Schema.optionalKey(Schema.Struct({})),
          filter_lt: Schema.optionalKey(Schema.Struct({})),
          filter_lteq: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BandwidthSnapshotEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
