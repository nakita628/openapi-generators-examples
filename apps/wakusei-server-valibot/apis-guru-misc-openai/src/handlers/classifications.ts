import { os } from '@orpc/server'
import {
  CreateClassificationRequestSchema,
  CreateClassificationResponseSchema,
} from '../components'

export const postClassifications = os
  .route({
    method: 'POST',
    path: '/classifications',
    tags: ['OpenAI'],
    summary:
      'Classifies the specified `query` using provided examples.\n\nThe endpoint first [searches](/docs/api-reference/searches) over the labeled examples\nto select the ones most relevant for the particular query. Then, the relevant examples\nare combined with the query to construct a prompt to produce the final label via the\n[completions](/docs/api-reference/completions) endpoint.\n\nLabeled examples can be provided via an uploaded `file`, or explicitly listed in the\nrequest using the `examples` parameter for quick tests and small scale use cases.\n',
    deprecated: true,
  })
  .input(CreateClassificationRequestSchema)
  .output(CreateClassificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
