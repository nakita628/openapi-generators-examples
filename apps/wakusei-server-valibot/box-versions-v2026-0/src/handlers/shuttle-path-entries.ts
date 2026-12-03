import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      job_id: v.string(),
      side: v.picklist(['source', 'target']),
      path: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      path_id: v.optional(v.string()),
      account_email: v.optional(v.string()),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(ShuttlePathEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
