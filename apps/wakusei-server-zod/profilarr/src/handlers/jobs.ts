import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      id: z.int().meta({ description: 'Job queue ID' }),
      jobType: z
        .string()
        .meta({ description: 'Job type identifier (e.g. backup.create, arr.sync)' }),
      status: z
        .enum(['queued', 'running', 'success', 'failed', 'cancelled'])
        .meta({ description: 'Current state of the job in the queue' }),
      source: z
        .enum(['manual', 'schedule', 'system'])
        .meta({ description: 'How the job was triggered' }),
      createdAt: z.string().meta({ description: 'When the job was enqueued' }),
      startedAt: z
        .string()
        .nullable()
        .meta({ description: 'When execution started (null if still queued)' }),
      finishedAt: z
        .string()
        .nullable()
        .meta({ description: 'When execution finished (null if not yet complete)' }),
      result: z
        .xor([
          z.object({
            status: z
              .enum(['success', 'failure', 'skipped', 'cancelled'])
              .meta({ description: 'Outcome of the job execution' }),
            output: z
              .string()
              .nullable()
              .meta({ description: 'Human-readable output from the handler' }),
            error: z.string().nullable().meta({ description: 'Error message if the job failed' }),
            durationMs: z.int().meta({ description: 'Execution time in milliseconds' }),
          }),
          z.null(),
        ])
        .meta({ description: 'Latest run result, or null if the job has not executed yet' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
