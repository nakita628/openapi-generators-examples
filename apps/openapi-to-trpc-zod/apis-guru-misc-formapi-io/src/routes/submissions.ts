import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const submissionsRouter = t.router({
  getSubmissions: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        created_after: z.string().exactOptional(),
        created_before: z.string().exactOptional(),
        type: z.string().exactOptional(),
        include_data: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        limit: z.number(),
        next_cursor: z.string().nullable(),
        submissions: z.array(SubmissionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubmissionsBatches: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubmissionsBatchesSubmissionBatchId: t.procedure
    .input(
      z.object({
        submission_batch_id: z.string(),
        include_submissions: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubmissionsSubmissionId: t.procedure
    .input(z.object({ submission_id: z.string(), include_data: z.boolean().exactOptional() }))
    .output(SubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubmissionsSubmissionId: t.procedure
    .input(z.object({ submission_id: z.string() }))
    .output(SubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
