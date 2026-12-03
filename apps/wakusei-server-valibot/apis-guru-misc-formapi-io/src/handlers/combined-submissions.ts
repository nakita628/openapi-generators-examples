import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.object({
        actions: v.optional(v.array(CombinedSubmissionActionSchema)),
        download_url: v.optional(v.nullable(v.string())),
        error_message: v.optional(v.nullable(v.string())),
        expired: v.boolean(),
        expires_at: v.optional(v.nullable(v.string())),
        expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        id: v.string(),
        metadata: v.optional(v.object({})),
        password: v.optional(v.nullable(v.string())),
        pdf_hash: v.optional(v.nullable(v.string())),
        source_pdfs: v.array(
          v.union([
            v.strictObject({
              id: v.string(),
              type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
          ]),
        ),
        state: v.picklist(['pending', 'processed', 'error']),
        submission_ids: v.array(v.string()),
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
    v.pipe(
      v.object({
        expires_in: v.optional(v.pipe(v.number(), v.integer())),
        metadata: v.optional(v.object({})),
        password: v.optional(v.string()),
        submission_ids: v.array(v.string()),
        test: v.optional(v.boolean()),
      }),
      v.metadata({
        examples: [
          {
            expires_in: 300,
            metadata: { bar: 'baz', foo: 123 },
            password: 'p@ssword',
            submission_ids: ['sub_000000000000000001', 'sub_000000000000000002'],
          },
        ],
      }),
    ),
  )
  .output(
    v.object({
      combined_submission: v.object({
        actions: v.optional(v.array(CombinedSubmissionActionSchema)),
        download_url: v.optional(v.nullable(v.string())),
        error_message: v.optional(v.nullable(v.string())),
        expired: v.boolean(),
        expires_at: v.optional(v.nullable(v.string())),
        expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        id: v.string(),
        metadata: v.optional(v.object({})),
        password: v.optional(v.nullable(v.string())),
        pdf_hash: v.optional(v.nullable(v.string())),
        source_pdfs: v.array(
          v.union([
            v.strictObject({
              id: v.string(),
              type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
            }),
            v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
          ]),
        ),
        state: v.picklist(['pending', 'processed', 'error']),
        submission_ids: v.array(v.string()),
      }),
      errors: v.optional(v.array(v.string())),
      status: v.picklist(['success', 'error']),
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
  .input(v.object({ combined_submission_id: v.string() }))
  .output(
    v.object({
      actions: v.optional(v.array(CombinedSubmissionActionSchema)),
      download_url: v.optional(v.nullable(v.string())),
      error_message: v.optional(v.nullable(v.string())),
      expired: v.boolean(),
      expires_at: v.optional(v.nullable(v.string())),
      expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      id: v.string(),
      metadata: v.optional(v.object({})),
      password: v.optional(v.nullable(v.string())),
      pdf_hash: v.optional(v.nullable(v.string())),
      source_pdfs: v.array(
        v.union([
          v.strictObject({
            id: v.string(),
            type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
        ]),
      ),
      state: v.picklist(['pending', 'processed', 'error']),
      submission_ids: v.array(v.string()),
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
  .input(v.object({ combined_submission_id: v.string() }))
  .output(
    v.object({
      actions: v.optional(v.array(CombinedSubmissionActionSchema)),
      download_url: v.optional(v.nullable(v.string())),
      error_message: v.optional(v.nullable(v.string())),
      expired: v.boolean(),
      expires_at: v.optional(v.nullable(v.string())),
      expires_in: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      id: v.string(),
      metadata: v.optional(v.object({})),
      password: v.optional(v.nullable(v.string())),
      pdf_hash: v.optional(v.nullable(v.string())),
      source_pdfs: v.array(
        v.union([
          v.strictObject({
            id: v.string(),
            type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
          }),
          v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
        ]),
      ),
      state: v.picklist(['pending', 'processed', 'error']),
      submission_ids: v.array(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
