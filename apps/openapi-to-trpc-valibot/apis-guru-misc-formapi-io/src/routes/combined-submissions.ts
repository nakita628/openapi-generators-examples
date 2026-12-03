import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CombinedSubmissionActionSchema } from '../components'

const t = initTRPC.create()

export const combinedSubmissionsRouter = t.router({
  getCombinedSubmissions: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer(), v.minValue(1)),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCombinedSubmissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCombinedSubmissionsCombinedSubmissionId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCombinedSubmissionsCombinedSubmissionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
