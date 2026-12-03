import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { RestoreJobListSchema, RestoreJobModelSchema } from '../components'

const t = initTRPC.create()

export const restoreJobsRouter = t.router({
  getRestoreJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          paginationToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestoreJobListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestoreJobsJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RestoreJobModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
