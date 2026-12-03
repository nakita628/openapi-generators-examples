import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
        download_url: z.string().nullable().exactOptional(),
        error_message: z.string().nullable().exactOptional(),
        expired: z.boolean(),
        expires_at: z.string().nullable().exactOptional(),
        expires_in: z.int().nullable().exactOptional(),
        id: z.string(),
        metadata: z.object({}).exactOptional(),
        password: z.string().nullable().exactOptional(),
        pdf_hash: z.string().nullable().exactOptional(),
        source_pdfs: z.array(
          z.xor([
            z.strictObject({
              id: z.string(),
              type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            z.strictObject({ type: z.literal('url'), url: z.url() }),
          ]),
        ),
        state: z.enum(['pending', 'processed', 'error']),
        submission_ids: z.array(z.string()),
      }),
    ),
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
    z
      .object({
        expires_in: z.int().exactOptional(),
        metadata: z.object({}).exactOptional(),
        password: z.string().exactOptional(),
        submission_ids: z.array(z.string()),
        test: z.boolean().exactOptional(),
      })
      .meta({
        examples: [
          {
            expires_in: 300,
            metadata: { bar: 'baz', foo: 123 },
            password: 'p@ssword',
            submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
          },
        ],
      }),
  )
  .output(
    z.object({
      combined_submission: z.object({
        actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
        download_url: z.string().nullable().exactOptional(),
        error_message: z.string().nullable().exactOptional(),
        expired: z.boolean(),
        expires_at: z.string().nullable().exactOptional(),
        expires_in: z.int().nullable().exactOptional(),
        id: z.string(),
        metadata: z.object({}).exactOptional(),
        password: z.string().nullable().exactOptional(),
        pdf_hash: z.string().nullable().exactOptional(),
        source_pdfs: z.array(
          z.xor([
            z.strictObject({
              id: z.string(),
              type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            z.strictObject({ type: z.literal('url'), url: z.url() }),
          ]),
        ),
        state: z.enum(['pending', 'processed', 'error']),
        submission_ids: z.array(z.string()),
      }),
      errors: z.array(z.string()).exactOptional(),
      status: z.enum(['success', 'error']),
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
  .input(z.object({ combined_submission_id: z.string() }))
  .output(
    z.object({
      actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
      download_url: z.string().nullable().exactOptional(),
      error_message: z.string().nullable().exactOptional(),
      expired: z.boolean(),
      expires_at: z.string().nullable().exactOptional(),
      expires_in: z.int().nullable().exactOptional(),
      id: z.string(),
      metadata: z.object({}).exactOptional(),
      password: z.string().nullable().exactOptional(),
      pdf_hash: z.string().nullable().exactOptional(),
      source_pdfs: z.array(
        z.xor([
          z.strictObject({
            id: z.string(),
            type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          z.strictObject({ type: z.literal('url'), url: z.url() }),
        ]),
      ),
      state: z.enum(['pending', 'processed', 'error']),
      submission_ids: z.array(z.string()),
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
  .input(z.object({ combined_submission_id: z.string() }))
  .output(
    z.object({
      actions: z.array(CombinedSubmissionActionSchema).exactOptional(),
      download_url: z.string().nullable().exactOptional(),
      error_message: z.string().nullable().exactOptional(),
      expired: z.boolean(),
      expires_at: z.string().nullable().exactOptional(),
      expires_in: z.int().nullable().exactOptional(),
      id: z.string(),
      metadata: z.object({}).exactOptional(),
      password: z.string().nullable().exactOptional(),
      pdf_hash: z.string().nullable().exactOptional(),
      source_pdfs: z.array(
        z.xor([
          z.strictObject({
            id: z.string(),
            type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          z.strictObject({ type: z.literal('url'), url: z.url() }),
        ]),
      ),
      state: z.enum(['pending', 'processed', 'error']),
      submission_ids: z.array(z.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
