import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      created_after: v.optional(v.string()),
      created_before: v.optional(v.string()),
      type: v.optional(v.string()),
      include_data: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.object({
      limit: v.number(),
      next_cursor: v.nullable(v.string()),
      submissions: v.array(SubmissionSchema),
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
    v.pipe(
      v.object({
        metadata: v.optional(v.object({})),
        submissions: v.array(
          v.object({
            css: v.optional(v.string()),
            data: v.object({}),
            html: v.optional(v.string()),
            metadata: v.optional(v.object({})),
            template_id: v.nullable(v.string()),
            test: v.optional(v.boolean()),
          }),
        ),
        template_id: v.optional(v.nullable(v.string())),
        test: v.optional(v.boolean()),
      }),
      v.metadata({
        examples: [
          {
            metadata: { job_id: 54321 },
            submissions: [
              {
                data: { first_name: 'Johnny', last_name: 'Smith' },
                metadata: { submission_number: 1 },
                template_id: 'tpl_000000000000000001',
                test: false,
              },
              {
                data: { first_name: 'Jane', last_name: 'Doe' },
                metadata: { submission_number: 2 },
                template_id: 'tpl_000000000000000001',
              },
            ],
            template_id: null,
            test: true,
          },
        ],
      }),
    ),
  )
  .output(
    v.object({
      error: v.optional(v.string()),
      errors: v.optional(v.array(v.string())),
      status: v.picklist(['success', 'error']),
      submission_batch: v.object({
        completion_percentage: v.pipe(v.number(), v.integer()),
        error_count: v.pipe(v.number(), v.integer()),
        id: v.string(),
        metadata: v.object({}),
        pending_count: v.pipe(v.number(), v.integer()),
        processed_at: v.nullable(v.string()),
        state: v.picklist(['pending', 'processed', 'error']),
        submissions: v.optional(v.array(SubmissionSchema)),
        total_count: v.pipe(v.number(), v.integer()),
      }),
      submissions: v.array(
        v.object({
          errors: v.optional(v.array(v.string())),
          status: v.picklist(['success', 'error', 'valid_but_not_saved']),
          submission: v.optional(SubmissionSchema),
        }),
      ),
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
    v.object({
      submission_batch_id: v.string(),
      include_submissions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.object({
      completion_percentage: v.pipe(v.number(), v.integer()),
      error_count: v.pipe(v.number(), v.integer()),
      id: v.string(),
      metadata: v.object({}),
      pending_count: v.pipe(v.number(), v.integer()),
      processed_at: v.nullable(v.string()),
      state: v.picklist(['pending', 'processed', 'error']),
      submissions: v.optional(v.array(SubmissionSchema)),
      total_count: v.pipe(v.number(), v.integer()),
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
    v.object({
      submission_id: v.string(),
      include_data: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(v.object({ submission_id: v.string() }))
  .output(SubmissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
