import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BotExportSpecificationSchema,
  BotLocaleExportSpecificationSchema,
  CreateExportResponseSchema,
  CustomVocabularyExportSpecificationSchema,
  DeleteExportResponseSchema,
  DescribeExportResponseSchema,
  ExportFilterSchema,
  ExportSortAttributeSchema,
  ListExportsResponseSchema,
  SortOrderSchema,
  UpdateExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  putExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceSpecification: Schema.Struct({
            botExportSpecification: Schema.optionalKey(
              (() => {
                const M0 = BotExportSpecificationSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Parameters for exporting a bot.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            botLocaleExportSpecification: Schema.optionalKey(
              (() => {
                const M0 = BotLocaleExportSpecificationSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Parameters for exporting a bot locale.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            customVocabularyExportSpecification: Schema.optionalKey(
              (() => {
                const M0 = CustomVocabularyExportSpecificationSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The parameters required to export a custom vocabulary.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({
            description:
              'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
          }),
          fileFormat: Schema.Literals(['LexJson', 'TSV']).annotate({
            description: 'The file format of the bot or bot locale definition files.',
          }),
          filePassword: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description:
                'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          botId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z]+$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ).annotate({
              description: 'The unique identifier that Amazon Lex assigned to the bot.',
            }),
          ),
          botVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(DRAFT|[0-9]+)$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 5, {
                expected: 'a string of at most 5 characters',
              }),
            ).annotate({ description: 'The version of the bot to list exports for. ' }),
          ),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              attribute: Schema.optionalKey(
                (() => {
                  const M0 = ExportSortAttributeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The export field to use for sorting.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              order: Schema.optionalKey(
                (() => {
                  const M0 = SortOrderSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The order to sort the list.' })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Provides information about sorting a list of exports.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(ExportFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
              }),
          ),
          localeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListExportsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exportId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeExportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExportsExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exportId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
          filePassword: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description: 'The new password to use to encrypt the export zip archive.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExportsExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exportId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
