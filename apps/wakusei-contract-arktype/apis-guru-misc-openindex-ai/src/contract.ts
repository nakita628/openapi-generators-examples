import { oc } from '@orpc/contract'
import { QueryRequestSchema, QueryResponseSchema } from './components'

export const contract = {
  postQuery: oc
    .route({
      method: 'POST',
      path: '/query',
      summary: 'Query',
      description:
        "Accepts search query objects array each with query and optional filter. Break down complex questions into sub-questions. Refine results by criteria, e.g. time / source, don't do this often. Split queries if ResponseTooLargeError occurs.",
      successDescription: 'Successful Response',
    })
    .input(QueryRequestSchema)
    .output(QueryResponseSchema),
}
