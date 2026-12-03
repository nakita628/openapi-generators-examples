import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Job queue ID')),
        jobType: v.pipe(
          v.string(),
          v.description('Job type identifier (e.g. backup.create, arr.sync)'),
        ),
        status: v.pipe(
          v.picklist(['queued', 'running', 'success', 'failed', 'cancelled']),
          v.description('Current state of the job in the queue'),
        ),
        source: v.pipe(
          v.picklist(['manual', 'schedule', 'system']),
          v.description('How the job was triggered'),
        ),
        createdAt: v.pipe(v.string(), v.description('When the job was enqueued')),
        startedAt: v.pipe(
          v.nullable(v.string()),
          v.description('When execution started (null if still queued)'),
        ),
        finishedAt: v.pipe(
          v.nullable(v.string()),
          v.description('When execution finished (null if not yet complete)'),
        ),
        result: v.pipe(
          v.union([
            v.object({
              status: v.pipe(
                v.picklist(['success', 'failure', 'skipped', 'cancelled']),
                v.description('Outcome of the job execution'),
              ),
              output: v.pipe(
                v.nullable(v.string()),
                v.description('Human-readable output from the handler'),
              ),
              error: v.pipe(
                v.nullable(v.string()),
                v.description('Error message if the job failed'),
              ),
              durationMs: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Execution time in milliseconds'),
              ),
            }),
            v.null(),
          ]),
          v.description('Latest run result, or null if the job has not executed yet'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
