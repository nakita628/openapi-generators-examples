import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CombinedSubmissionActionSchema } from '../components'

const t = initTRPC.create()

export const combinedSubmissionsV2Router = t.router({
  postCombinedSubmissionsV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            delete_custom_files: Schema.optionalKey(Schema.Boolean),
            expires_in: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            metadata: Schema.optionalKey(Schema.Struct({})),
            password: Schema.optionalKey(Schema.String),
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
            test: Schema.optionalKey(Schema.Boolean),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'delete_custom_files',
                  'expires_in',
                  'metadata',
                  'password',
                  'source_pdfs',
                  'test',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            jsonSchemaExamples: [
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
})
