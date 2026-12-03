import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubmissionSchema } from '../components'

export const getSubmissions = os
  .route({
    method: 'GET',
    path: '/submissions',
    tags: ['PDF'],
    summary: 'List all submissions',
    successDescription: 'listing submissions',
  })
  .input(
    type({
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'created_after?': type('string'),
      'created_before?': type('string'),
      'type?': type('string'),
      'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      limit: 'number',
      next_cursor: 'string | null',
      submissions: type(SubmissionSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubmissionsBatches = os
  .route({
    method: 'POST',
    path: '/submissions/batches',
    tags: ['PDF'],
    summary: 'Generates multiple PDFs',
    successDescription: 'some PDFs with invalid data',
  })
  .input(
    type({
      'metadata?': type({}),
      submissions: type(
        type({
          'css?': 'string',
          data: type({}),
          'html?': 'string',
          'metadata?': type({}),
          template_id: 'string | null',
          'test?': 'boolean',
        }),
      ).array(),
      'template_id?': 'string | null',
      'test?': 'boolean',
    }),
  )
  .output(
    type({
      'error?': 'string',
      'errors?': 'string[]',
      status: "'success' | 'error'",
      submission_batch: type({
        completion_percentage: 'number.integer',
        error_count: 'number.integer',
        id: 'string',
        metadata: type({}),
        pending_count: 'number.integer',
        processed_at: 'string | null',
        state: "'pending' | 'processed' | 'error'",
        'submissions?': type(SubmissionSchema).array(),
        total_count: 'number.integer',
      }),
      submissions: type(
        type({
          'errors?': 'string[]',
          status: "'success' | 'error' | 'valid_but_not_saved'",
          'submission?': SubmissionSchema,
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubmissionsBatchesSubmissionBatchId = os
  .route({
    method: 'GET',
    path: '/submissions/batches/{submission_batch_id}',
    tags: ['PDF'],
    summary: 'Check the status of a submission batch job',
    successDescription: 'processed submission batch found',
  })
  .input(
    type({
      submission_batch_id: type('string'),
      'include_submissions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      completion_percentage: 'number.integer',
      error_count: 'number.integer',
      id: 'string',
      metadata: type({}),
      pending_count: 'number.integer',
      processed_at: 'string | null',
      state: "'pending' | 'processed' | 'error'",
      'submissions?': type(SubmissionSchema).array(),
      total_count: 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubmissionsSubmissionId = os
  .route({
    method: 'GET',
    path: '/submissions/{submission_id}',
    tags: ['PDF'],
    summary: 'Check the status of a PDF',
    successDescription: 'processed submission found',
  })
  .input(
    type({
      submission_id: type('string'),
      'include_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SubmissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubmissionsSubmissionId = os
  .route({
    method: 'DELETE',
    path: '/submissions/{submission_id}',
    tags: ['PDF'],
    summary: 'Expire a PDF submission',
    successDescription: 'submission was expired',
  })
  .input(type({ submission_id: type('string') }))
  .output(SubmissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
