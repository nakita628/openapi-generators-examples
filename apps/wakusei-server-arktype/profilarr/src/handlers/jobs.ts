import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      id: type('number.integer').describe('Job queue ID'),
      jobType: type('string').describe('Job type identifier (e.g. backup.create, arr.sync)'),
      status: type("'queued' | 'running' | 'success' | 'failed' | 'cancelled'").describe(
        'Current state of the job in the queue',
      ),
      source: type("'manual' | 'schedule' | 'system'").describe('How the job was triggered'),
      createdAt: type('string').describe('When the job was enqueued'),
      startedAt: type('string | null').describe('When execution started (null if still queued)'),
      finishedAt: type('string | null').describe(
        'When execution finished (null if not yet complete)',
      ),
      result: type(
        type({
          status: type("'success' | 'failure' | 'skipped' | 'cancelled'").describe(
            'Outcome of the job execution',
          ),
          output: type('string | null').describe('Human-readable output from the handler'),
          error: type('string | null').describe('Error message if the job failed'),
          durationMs: type('number.integer').describe('Execution time in milliseconds'),
        }),
      )
        .or('null')
        .describe('Latest run result, or null if the job has not executed yet'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
