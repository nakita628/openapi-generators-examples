import { os } from '@orpc/server'
import { type } from 'arktype'
import { CombinedSubmissionActionSchema } from '../components'

export const postCombinedSubmissionsV2 = os
  .route({
    method: 'POST',
    path: '/combined_submissions?v=2',
    tags: ['PDF'],
    summary: 'Merge submission PDFs, template PDFs, or custom files',
    successStatus: 201,
    successDescription: 'combined submission created',
  })
  .input(
    type({
      'delete_custom_files?': 'boolean',
      'expires_in?': 'number.integer',
      'metadata?': type({}),
      'password?': 'string',
      source_pdfs: type(
        type(
          type({
            id: 'string',
            type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
            '+': 'reject',
          }),
        ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
      ).array(),
      'test?': 'boolean',
      '+': 'reject',
    }),
  )
  .output(
    type({
      combined_submission: type({
        'actions?': type(CombinedSubmissionActionSchema).array(),
        'download_url?': 'string | null',
        'error_message?': 'string | null',
        expired: 'boolean',
        'expires_at?': 'string | null',
        'expires_in?': 'number.integer | null',
        id: 'string',
        'metadata?': type({}),
        'password?': 'string | null',
        'pdf_hash?': 'string | null',
        source_pdfs: type(
          type(
            type({
              id: 'string',
              type: "'submission' | 'combined_submission' | 'template' | 'custom_file'",
              '+': 'reject',
            }),
          ).or(type({ type: "'url'", url: 'string.url', '+': 'reject' })),
        ).array(),
        state: "'pending' | 'processed' | 'error'",
        submission_ids: 'string[]',
      }),
      'errors?': 'string[]',
      status: "'success' | 'error'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
