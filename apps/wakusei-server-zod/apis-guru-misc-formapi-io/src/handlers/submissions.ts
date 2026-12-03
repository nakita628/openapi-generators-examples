import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      created_after: z.string().exactOptional(),
      created_before: z.string().exactOptional(),
      type: z.string().exactOptional(),
      include_data: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      limit: z.number(),
      next_cursor: z.string().nullable(),
      submissions: z.array(SubmissionSchema),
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
    z
      .object({
        metadata: z.object({}).exactOptional(),
        submissions: z.array(
          z.object({
            css: z.string().exactOptional(),
            data: z.object({}),
            html: z.string().exactOptional(),
            metadata: z.object({}).exactOptional(),
            template_id: z.string().nullable(),
            test: z.boolean().exactOptional(),
          }),
        ),
        template_id: z.string().nullable().exactOptional(),
        test: z.boolean().exactOptional(),
      })
      .meta({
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
  )
  .output(
    z.object({
      error: z.string().exactOptional(),
      errors: z.array(z.string()).exactOptional(),
      status: z.enum(['success', 'error']),
      submission_batch: z.object({
        completion_percentage: z.int(),
        error_count: z.int(),
        id: z.string(),
        metadata: z.object({}),
        pending_count: z.int(),
        processed_at: z.string().nullable(),
        state: z.enum(['pending', 'processed', 'error']),
        submissions: z.array(SubmissionSchema).exactOptional(),
        total_count: z.int(),
      }),
      submissions: z.array(
        z.object({
          errors: z.array(z.string()).exactOptional(),
          status: z.enum(['success', 'error', 'valid_but_not_saved']),
          submission: SubmissionSchema.exactOptional(),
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
    z.object({
      submission_batch_id: z.string(),
      include_submissions: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      completion_percentage: z.int(),
      error_count: z.int(),
      id: z.string(),
      metadata: z.object({}),
      pending_count: z.int(),
      processed_at: z.string().nullable(),
      state: z.enum(['pending', 'processed', 'error']),
      submissions: z.array(SubmissionSchema).exactOptional(),
      total_count: z.int(),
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
  .input(z.object({ submission_id: z.string(), include_data: z.stringbool().exactOptional() }))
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
  .input(z.object({ submission_id: z.string() }))
  .output(SubmissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
