import { os } from '@orpc/server'
import * as v from 'valibot'

export const getJobsId = os
  .route({
    method: 'GET',
    path: '/jobs/{id}',
    tags: ['Jobs'],
    summary: 'Get Job Status',
    description:
      'Returns the current status of a job queue entry.\n\n**Use cases:**\n- Polling for completion after creating a backup\n- Checking if a scheduled job has run\n- Inspecting job errors after failure\n\n**Behavior:**\n- Returns the job queue record with its current status\n- If the job has executed, `result` includes the latest run history\n- If the job is still queued or running, `result` is null\n',
    successDescription: 'Job found',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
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
            error: v.pipe(v.nullable(v.string()), v.description('Error message if the job failed')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
