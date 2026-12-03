import { os } from '@orpc/server'
import * as z from 'zod'

export const getServiceLogsListFiles = os
  .route({
    method: 'GET',
    path: '/service_logs/list_files',
    tags: ['service_logs'],
    summary: 'list log files ordered by timestamp',
    successDescription: 'time',
  })
  .input(
    z.object({
      before: z.iso.datetime({ offset: true }).exactOptional(),
      after: z.iso.datetime({ offset: true }).exactOptional(),
      with_error: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        hostname: z.string(),
        mode: z.string(),
        worker_group: z.string().exactOptional(),
        log_ts: z.iso.datetime({ offset: true }),
        file_path: z.string(),
        ok_lines: z.int().exactOptional(),
        err_lines: z.int().exactOptional(),
        json_fmt: z.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceLogsGetLogFilePath = os
  .route({
    method: 'GET',
    path: '/service_logs/get_log_file/{path}',
    tags: ['service_logs'],
    summary: 'get log file by path',
    successDescription: 'log stream',
  })
  .input(z.object({ path: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
