import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetJobResponseSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  postJobsJobIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'job-id': Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({ description: 'A human-readable message' }),
        }).annotate({ description: 'message response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(GetJobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
