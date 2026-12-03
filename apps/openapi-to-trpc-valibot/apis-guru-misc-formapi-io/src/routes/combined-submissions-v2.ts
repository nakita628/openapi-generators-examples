import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CombinedSubmissionActionSchema } from '../components'

const t = initTRPC.create()

export const combinedSubmissionsV2Router = t.router({
  postCombinedSubmissionsV2: t.procedure
    .input(
      v.pipe(
        v.strictObject({
          delete_custom_files: v.optional(v.boolean()),
          expires_in: v.optional(v.pipe(v.number(), v.integer())),
          metadata: v.optional(v.object({})),
          password: v.optional(v.string()),
          source_pdfs: v.array(
            v.union([
              v.strictObject({
                id: v.string(),
                type: v.picklist(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              v.strictObject({ type: v.literal('url'), url: v.pipe(v.string(), v.url()) }),
            ]),
          ),
          test: v.optional(v.boolean()),
        }),
        v.metadata({
          examples: [
            {
              delete_custom_files: true,
              expires_in: 300,
              metadata: { bar: 'baz', foo: 123 },
              source_pdfs: [
                { id: 'sub_000000000000000001', type: 'submission' },
                { id: 'tpl_000000000000000001', type: 'template' },
                { id: 'sub_000000000000000002', type: 'submission' },
                { id: 'cfi_0000000000000000000000001', type: 'custom_file' },
                { id: 'com_000000000000000001', type: 'combined_submission' },
                { type: 'url', url: 'http://example.com/test-pdf.pdf' },
              ],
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
})
