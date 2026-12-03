import { os } from '@orpc/server'
import { type } from 'arktype'
import { CombinedSubmissionActionSchema } from '../components'

export const getCombinedSubmissions = os
  .route({
    method: 'GET',
    path: '/combined_submissions',
    tags: ['PDF'],
    summary: 'Get a list of all combined submissions',
    successDescription: 'enumerate all combined submissions',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    }),
  )
  .output(
    type(
      type({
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
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCombinedSubmissions = os
  .route({
    method: 'POST',
    path: '/combined_submissions',
    tags: ['PDF'],
    summary: 'Merge generated PDFs together',
    successStatus: 201,
    successDescription: 'combined submission created',
  })
  .input(
    type({
      'expires_in?': 'number.integer',
      'metadata?': type({}),
      'password?': 'string',
      submission_ids: 'string[]',
      'test?': 'boolean',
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

export const getCombinedSubmissionsCombinedSubmissionId = os
  .route({
    method: 'GET',
    path: '/combined_submissions/{combined_submission_id}',
    tags: ['PDF'],
    summary: 'Check the status of a combined submission (merged PDFs)',
    successDescription: 'processed combined submission found',
  })
  .input(type({ combined_submission_id: type('string') }))
  .output(
    type({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCombinedSubmissionsCombinedSubmissionId = os
  .route({
    method: 'DELETE',
    path: '/combined_submissions/{combined_submission_id}',
    tags: ['PDF'],
    summary: 'Expire a combined submission',
    successDescription: 'submission was expired',
  })
  .input(type({ combined_submission_id: type('string') }))
  .output(
    type({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
