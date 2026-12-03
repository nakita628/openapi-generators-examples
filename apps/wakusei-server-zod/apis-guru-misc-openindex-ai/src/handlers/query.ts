import { os } from '@orpc/server'
import { QueryRequestSchema, QueryResponseSchema } from '../components'

export const postQuery = os
  .route({
    method: 'POST',
    path: '/query',
    summary: 'Query',
    description:
      "Accepts search query objects array each with query and optional filter. Break down complex questions into sub-questions. Refine results by criteria, e.g. time / source, don't do this often. Split queries if ResponseTooLargeError occurs.",
    successDescription: 'Successful Response',
  })
  .input(QueryRequestSchema)
  .output(QueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
