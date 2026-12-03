import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Job queue ID' }),
          jobType: Schema.String.annotate({
            description: 'Job type identifier (e.g. backup.create, arr.sync)',
          }),
          status: Schema.Literals(['queued', 'running', 'success', 'failed', 'cancelled']).annotate(
            { description: 'Current state of the job in the queue' },
          ),
          source: Schema.Literals(['manual', 'schedule', 'system']).annotate({
            description: 'How the job was triggered',
          }),
          createdAt: Schema.String.annotate({ description: 'When the job was enqueued' }),
          startedAt: Schema.NullOr(Schema.String).annotate({
            description: 'When execution started (null if still queued)',
          }),
          finishedAt: Schema.NullOr(Schema.String).annotate({
            description: 'When execution finished (null if not yet complete)',
          }),
          result: Schema.Union([
            Schema.Struct({
              status: Schema.Literals(['success', 'failure', 'skipped', 'cancelled']).annotate({
                description: 'Outcome of the job execution',
              }),
              output: Schema.NullOr(Schema.String).annotate({
                description: 'Human-readable output from the handler',
              }),
              error: Schema.NullOr(Schema.String).annotate({
                description: 'Error message if the job failed',
              }),
              durationMs: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Execution time in milliseconds',
              }),
            }),
            Schema.Null,
          ]).annotate({
            description: 'Latest run result, or null if the job has not executed yet',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
