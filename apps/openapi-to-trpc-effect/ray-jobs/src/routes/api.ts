import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JobDetailsSchema, JobSubmitRequestSchema, JobSubmitResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiVersion: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The version of the Ray Jobs API running on the server.',
            }),
          ),
          ray_version: Schema.optionalKey(
            Schema.String.annotate({ description: 'The version of Ray running on the server.' }),
          ),
          ray_commit: Schema.optionalKey(
            Schema.String.annotate({ description: 'The commit of Ray running on the server.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(JobDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobs: t.procedure
    .input(Schema.toStandardSchemaV1(JobSubmitRequestSchema))
    .output(Schema.toStandardSchemaV1(JobSubmitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiJobsSubmissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the job was deleted.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsSubmissionIdStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stopped: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the job was stopped.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionIdLogs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logs: Schema.optionalKey(Schema.String.annotate({ description: 'The logs of the job.' })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsSubmissionIdLogsTail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
