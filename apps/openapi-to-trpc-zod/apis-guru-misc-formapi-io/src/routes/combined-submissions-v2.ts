import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CombinedSubmissionActionSchema } from '../components'

const t = initTRPC.create()

export const combinedSubmissionsV2Router = t.router({
  postCombinedSubmissionsV2: t.procedure
    .input(
      z
        .strictObject({
          delete_custom_files: z.boolean().exactOptional(),
          expires_in: z.int().exactOptional(),
          metadata: z.object({}).exactOptional(),
          password: z.string().exactOptional(),
          source_pdfs: z.array(
            z.xor([
              z.strictObject({
                id: z.string(),
                type: z.enum(['submission', 'combined_submission', 'template', 'custom_file']),
              }),
              z.strictObject({ type: z.literal('url'), url: z.url() }),
            ]),
          ),
          test: z.boolean().exactOptional(),
        })
        .meta({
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
})
