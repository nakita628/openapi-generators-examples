import { os } from '@orpc/server'
import * as z from 'zod'
import { ShuttlePathEntriesSchema } from '../components'

export const getShuttlePathEntries = os
  .route({
    method: 'GET',
    path: '/shuttle_path_entries',
    tags: ['Shuttle'],
    summary: 'List shuttle path entries',
    description:
      'Returns a paginated list of source or target path entries for a shuttle\njob. Call with only `job_id` and `side` to list the roots, then browse one\nlevel at a time using `path`, `path_id`, or both. Each entry includes\n`path`, `path_id`, `is_directory`, and a `scope` object (`account` or\n`shared_space`) so a mapping can be created from that row without extra\nbrowse state. Valid values depend on the selected system.',
    successDescription: 'Returns a paginated list of shuttle path entries.',
  })
  .input(
    z.object({
      job_id: z.string(),
      side: z.enum(['source', 'target']),
      path: z.string().min(1).exactOptional(),
      path_id: z.string().exactOptional(),
      account_email: z.string().exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(ShuttlePathEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
