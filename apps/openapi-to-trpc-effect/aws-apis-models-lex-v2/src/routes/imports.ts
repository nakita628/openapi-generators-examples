import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BotImportSpecificationSchema,
  BotLocaleImportSpecificationSchema,
  CustomVocabularyImportSpecificationSchema,
  DeleteImportResponseSchema,
  DescribeImportResponseSchema,
  ImportFilterSchema,
  ImportSortAttributeSchema,
  ListImportsResponseSchema,
  SortOrderSchema,
  StartImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const importsRouter = t.router({
  getImportsImportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          importId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeImportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImportsImportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          importId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          importId: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z]+$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ).annotate({
            description:
              'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
          }),
          resourceSpecification: Schema.Struct({
            botImportSpecification: Schema.optionalKey(
              (() => {
                const M0 = BotImportSpecificationSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Parameters for importing a bot.',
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
            botLocaleImportSpecification: Schema.optionalKey(
              (() => {
                const M0 = BotLocaleImportSpecificationSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Parameters for importing a bot locale.',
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
            customVocabularyImportSpecification: Schema.optionalKey(
              CustomVocabularyImportSpecificationSchema,
            ),
          }).annotate({
            description:
              'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
          }),
          mergeStrategy: Schema.Literals(['Overwrite', 'FailOnConflict', 'Append']).annotate({
            description:
              'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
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
                'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postImports: t.procedure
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
              Schema.isPattern(/^DRAFT$/),
              Schema.makeFilter((input) => [...input].length === 5, {
                expected: 'a string of 5 characters',
              }),
            ).annotate({ description: 'The version of the bot to list imports for.' }),
          ),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              attribute: Schema.optionalKey(
                (() => {
                  const M0 = ImportSortAttributeSchema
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
            }).annotate({ description: 'Provides information for sorting a list of imports.' }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(ImportFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
              }),
          ),
          localeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImportsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
