import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const submissionsRouter = t.router({
  getSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
          created_after: Schema.optionalKey(Schema.String),
          created_before: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          include_data: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number,
          next_cursor: Schema.NullOr(Schema.String),
          submissions: Schema.Array(SubmissionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubmissionsBatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metadata: Schema.optionalKey(Schema.Struct({})),
          submissions: Schema.Array(
            Schema.Struct({
              css: Schema.optionalKey(Schema.String),
              data: Schema.Struct({}),
              html: Schema.optionalKey(Schema.String),
              metadata: Schema.optionalKey(Schema.Struct({})),
              template_id: Schema.NullOr(Schema.String),
              test: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          template_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          test: Schema.optionalKey(Schema.Boolean),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.String),
          errors: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.Literals(['success', 'error']),
          submission_batch: Schema.Struct({
            completion_percentage: Schema.Number.check(Schema.isInt()),
            error_count: Schema.Number.check(Schema.isInt()),
            id: Schema.String,
            metadata: Schema.Struct({}),
            pending_count: Schema.Number.check(Schema.isInt()),
            processed_at: Schema.NullOr(Schema.String),
            state: Schema.Literals(['pending', 'processed', 'error']),
            submissions: Schema.optionalKey(Schema.Array(SubmissionSchema)),
            total_count: Schema.Number.check(Schema.isInt()),
          }),
          submissions: Schema.Array(
            Schema.Struct({
              errors: Schema.optionalKey(Schema.Array(Schema.String)),
              status: Schema.Literals(['success', 'error', 'valid_but_not_saved']),
              submission: Schema.optionalKey(SubmissionSchema),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubmissionsBatchesSubmissionBatchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          submission_batch_id: Schema.String,
          include_submissions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completion_percentage: Schema.Number.check(Schema.isInt()),
          error_count: Schema.Number.check(Schema.isInt()),
          id: Schema.String,
          metadata: Schema.Struct({}),
          pending_count: Schema.Number.check(Schema.isInt()),
          processed_at: Schema.NullOr(Schema.String),
          state: Schema.Literals(['pending', 'processed', 'error']),
          submissions: Schema.optionalKey(Schema.Array(SubmissionSchema)),
          total_count: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubmissionsSubmissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          submission_id: Schema.String,
          include_data: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubmissionsSubmissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
