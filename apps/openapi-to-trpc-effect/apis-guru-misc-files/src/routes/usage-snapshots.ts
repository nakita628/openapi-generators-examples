import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UsageSnapshotEntitySchema } from '../components'

const t = initTRPC.create()

export const usageSnapshotsRouter = t.router({
  getUsageSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsageSnapshotEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
