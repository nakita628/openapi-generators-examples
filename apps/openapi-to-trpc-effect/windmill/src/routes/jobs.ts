import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsDbClock: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCompletedCountByTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          horizon_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          workspace_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({ tag: Schema.String, count: Schema.Number.check(Schema.isInt()) }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
