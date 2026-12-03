import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const submissionsRouter = t.router({
  getSubmissions: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.number(),
          created_after: v.string(),
          created_before: v.string(),
          type: v.string(),
          include_data: v.boolean(),
        }),
      ),
    )
    .output(
      v.object({
        limit: v.number(),
        next_cursor: v.nullable(v.string()),
        submissions: v.array(SubmissionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubmissionsBatches: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubmissionsBatchesSubmissionBatchId: t.procedure
    .input(
      v.object({ submission_batch_id: v.string(), include_submissions: v.optional(v.boolean()) }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubmissionsSubmissionId: t.procedure
    .input(v.object({ submission_id: v.string(), include_data: v.optional(v.boolean()) }))
    .output(SubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubmissionsSubmissionId: t.procedure
    .input(v.object({ submission_id: v.string() }))
    .output(SubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
