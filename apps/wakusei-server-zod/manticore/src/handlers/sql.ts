import { os } from '@orpc/server'
import * as z from 'zod'
import { SqlResponseSchema } from '../components'

export const postSql = os
  .route({
    method: 'POST',
    path: '/sql',
    tags: ['Utils'],
    summary: 'Perform SQL requests',
    description:
      'Run a query in SQL format.\nExpects a query string passed through `body` parameter and optional `raw_response` parameter that defines a format of response.\n`raw_response` can be set to `False` for Select queries only, e.g., `SELECT * FROM mytable`\nThe query string must stay as it is, no URL encoding is needed.\nThe response object depends on the query executed. In select mode the response has same format as `/search` operation.\n',
    successDescription:
      'In case of SELECT-only in mode none the response schema is the same as of `search`.\nIn case of `mode=raw` or `raw_response=true` the response depends on the query executed.\n',
  })
  .input(z.object({ raw_response: z.stringbool().default(true).exactOptional() }))
  .output(SqlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
