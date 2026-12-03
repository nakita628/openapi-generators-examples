import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CreateChangesetResponseSchema,
  CreateDataViewResponseSchema,
  DataViewDestinationTypeSchema,
  ExportFileFormatSchema,
  GetChangesetResponseSchema,
  GetDataViewResponseSchema,
  GetExternalDataViewAccessDetailsResponseSchema,
  ListChangesetsResponseSchema,
  ListDataViewsResponseSchema,
  S3DestinationFormatOptionsSchema,
  StringMapValueSchema,
  StringValueLength1to255Schema,
  UpdateChangesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const datasetsRouter = t.router({
  getDatasetsDatasetIdChangesetsv2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID for a given Dataset' }),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListChangesetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdChangesetsv2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID for a given Dataset' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Idempotence Token for API operations' }),
          ),
          changeType: Schema.Literals(['REPLACE', 'APPEND', 'MODIFY']).annotate({
            description: 'Indicates how the given change will be applied to the dataset.',
          }),
          sourceParams: Schema.Record(Schema.String, StringMapValueSchema).annotate({
            description: 'Source Parameters of a Changeset',
          }),
          formatParams: Schema.Record(Schema.String, StringMapValueSchema).annotate({
            description: 'Format Parameters of a Changeset',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChangesetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdDataviewsv2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID for a given Dataset' }),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDataViewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdDataviewsv2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID for a given Dataset' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Idempotence Token for API operations' }),
          ),
          autoUpdate: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Common Boolean data type' }),
          ),
          sortColumns: Schema.optionalKey(
            Schema.Array(StringValueLength1to255Schema).annotate({
              description: 'DataView Sort Column List',
            }),
          ),
          partitionColumns: Schema.optionalKey(
            Schema.Array(StringValueLength1to255Schema).annotate({
              description: 'DataView Partition Column List',
            }),
          ),
          asOfTimestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Milliseconds since UTC epoch',
            }),
          ),
          destinationTypeParams: Schema.Struct({
            destinationType: Schema.optionalKey(
              (() => {
                const M0 = DataViewDestinationTypeSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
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
            s3DestinationExportFileFormat: Schema.optionalKey(
              (() => {
                const M0 = ExportFileFormatSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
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
            s3DestinationExportFileFormatOptions: Schema.optionalKey(
              (() => {
                const M0 = S3DestinationFormatOptionsSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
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
          }).annotate({ description: 'Structure for the Dataview destination type parameters.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDataViewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdChangesetsv2ChangesetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID for a given Dataset' }),
          changesetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID used to identify a Changeset' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChangesetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDatasetsDatasetIdChangesetsv2ChangesetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID for a given Dataset' }),
          changesetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID used to identify a Changeset' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Idempotence Token for API operations' }),
          ),
          sourceParams: Schema.Record(Schema.String, StringMapValueSchema).annotate({
            description: 'Source Parameters of a Changeset',
          }),
          formatParams: Schema.Record(Schema.String, StringMapValueSchema).annotate({
            description: 'Format Parameters of a Changeset',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChangesetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDatasetsDatasetIdDataviewsv2DataviewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataviewId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'DataView ID' }),
          datasetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID for a given Dataset' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDataViewResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataviewId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'DataView ID' }),
          datasetId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 26, {
              expected: 'a string of at most 26 characters',
            }),
          ).annotate({ description: 'ID for a given Dataset' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetExternalDataViewAccessDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
