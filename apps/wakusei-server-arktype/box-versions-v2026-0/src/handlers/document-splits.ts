import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DocumentSplitCreateRequestSchema,
  DocumentSplitCreateResponseSchema,
  DocumentSplitSchema,
  DocumentSplitsSchema,
} from '../components'

export const getDocumentSplits = os
  .route({
    method: 'GET',
    path: '/document_splits',
    tags: ['Document Split'],
    summary: 'List Document Split jobs',
    description:
      'Returns a paginated list of Document Split jobs accessible to the\nauthenticated user.',
    successDescription: 'Returns a paginated list of Document Split jobs.',
  })
  .input(
    type({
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
  .output(DocumentSplitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentSplits = os
  .route({
    method: 'POST',
    path: '/document_splits',
    tags: ['Document Split'],
    summary: 'Create Document Split job',
    description:
      'Initiates a Document Split job for the supplied source file. The job runs\nasynchronously; clients can poll the returned job ID to track progress.\n\nAll split-specific input lives under `split_input`. When\n`split_input.split_type` is `manual`, provide\n`split_input.split_definition` (continuous page ranges; `version` may be\nomitted or `v_1`). When `split_input.split_type` is `page_selection`,\nprovide `split_input.page_selection` (non-linear page segments; `version`\nmay be omitted or `v_2`). `split_input.prompt` must not be provided for\neither of those variants. When `split_input.split_type` is `smart`,\n`split_input.prompt` is required and neither\n`split_input.split_definition` nor `split_input.page_selection` must be\nprovided.',
    successStatus: 202,
    successDescription:
      'The Document Split job was accepted for processing. Returns a reference\nto the newly created job.',
  })
  .input(DocumentSplitCreateRequestSchema)
  .output(DocumentSplitCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentSplitsDocumentSplitId = os
  .route({
    method: 'GET',
    path: '/document_splits/{document_split_id}',
    tags: ['Document Split'],
    summary: 'Get Document Split job by ID',
    description:
      'Returns details for a single Document Split job identified by its ID,\nincluding the current status, the input definition, and any output files\nproduced by the job.',
    successDescription: 'Returns the Document Split job.',
  })
  .input(type({ document_split_id: type('string') }))
  .output(DocumentSplitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
