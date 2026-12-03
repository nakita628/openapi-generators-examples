import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      job_id: type('string'),
      side: type("'source' | 'target'"),
      'path?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'path_id?': type('string'),
      'account_email?': type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(ShuttlePathEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
