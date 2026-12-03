import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CombinedSubmissionActionSchema } from '../components'

const t = initTRPC.create()

export const combinedSubmissionsRouter = t.router({
  getCombinedSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
            download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
            expired: Schema.Boolean,
            expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            expires_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            id: Schema.String,
            metadata: Schema.optionalKey(Schema.Struct({})),
            password: Schema.optionalKey(Schema.NullOr(Schema.String)),
            pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            source_pdfs: Schema.Array(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.String,
                    type: Schema.Literals([
                      'submission',
                      'combined_submission',
                      'template',
                      'custom_file',
                    ]),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('url'),
                    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'url'].includes(key)),
                  ),
                ),
              ]),
            ),
            state: Schema.Literals(['pending', 'processed', 'error']),
            submission_ids: Schema.Array(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCombinedSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.Struct({})),
          password: Schema.optionalKey(Schema.String),
          submission_ids: Schema.Array(Schema.String),
          test: Schema.optionalKey(Schema.Boolean),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          combined_submission: Schema.Struct({
            actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
            download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
            error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
            expired: Schema.Boolean,
            expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            expires_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            id: Schema.String,
            metadata: Schema.optionalKey(Schema.Struct({})),
            password: Schema.optionalKey(Schema.NullOr(Schema.String)),
            pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
            source_pdfs: Schema.Array(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.String,
                    type: Schema.Literals([
                      'submission',
                      'combined_submission',
                      'template',
                      'custom_file',
                    ]),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('url'),
                    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'url'].includes(key)),
                  ),
                ),
              ]),
            ),
            state: Schema.Literals(['pending', 'processed', 'error']),
            submission_ids: Schema.Array(Schema.String),
          }),
          errors: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.Literals(['success', 'error']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCombinedSubmissionsCombinedSubmissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ combined_submission_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
          download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
          expired: Schema.Boolean,
          expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
          expires_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          id: Schema.String,
          metadata: Schema.optionalKey(Schema.Struct({})),
          password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          source_pdfs: Schema.Array(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  type: Schema.Literals([
                    'submission',
                    'combined_submission',
                    'template',
                    'custom_file',
                  ]),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literal('url'),
                  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type', 'url'].includes(key)),
                ),
              ),
            ]),
          ),
          state: Schema.Literals(['pending', 'processed', 'error']),
          submission_ids: Schema.Array(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCombinedSubmissionsCombinedSubmissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ combined_submission_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.Array(CombinedSubmissionActionSchema)),
          download_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
          error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
          expired: Schema.Boolean,
          expires_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
          expires_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          id: Schema.String,
          metadata: Schema.optionalKey(Schema.Struct({})),
          password: Schema.optionalKey(Schema.NullOr(Schema.String)),
          pdf_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          source_pdfs: Schema.Array(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  type: Schema.Literals([
                    'submission',
                    'combined_submission',
                    'template',
                    'custom_file',
                  ]),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'type'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literal('url'),
                  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type', 'url'].includes(key)),
                ),
              ),
            ]),
          ),
          state: Schema.Literals(['pending', 'processed', 'error']),
          submission_ids: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
