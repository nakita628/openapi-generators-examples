import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CombinedSubmissionActionSchema } from '../components'

const t = initTRPC.create()

export const combinedSubmissionsRouter = t.router({
  getCombinedSubmissions: t.procedure
    .input(
      z.object({
        page: z.int().min(1).exactOptional(),
        per_page: z.int().min(1).max(50).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCombinedSubmissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCombinedSubmissionsCombinedSubmissionId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCombinedSubmissionsCombinedSubmissionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
