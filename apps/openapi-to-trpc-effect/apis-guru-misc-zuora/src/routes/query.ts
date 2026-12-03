import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { SubmitDataQueryRequestSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQueryJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queryStatus: Schema.optionalKey(
            Schema.Literals(['accepted', 'in_progress', 'completed', 'failed', 'cancelled']),
          ),
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryJobs: t.procedure
    .input(Schema.toStandardSchemaV1(SubmitDataQueryRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'job-id': Schema.String.check(
            Schema.isUUID(),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'job-id': Schema.String.check(
            Schema.isUUID(),
            Schema.makeFilter((input) => [...input].length === 64, {
              expected: 'a string of 64 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
