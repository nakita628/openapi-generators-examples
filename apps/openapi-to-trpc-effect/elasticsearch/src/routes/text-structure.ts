import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IngestTypesPipelineConfigSchema,
  TextStructureFindStructureFindStructureFormatSchema,
  TextStructureTestGrokPatternMatchedTextSchema,
  TextStructureTypesEcsCompatibilityTypeSchema,
  TextStructureTypesFieldStatSchema,
  TextStructureTypesFormatTypeSchema,
  TypesDurationSchema,
  TypesFieldSchema,
  TypesGrokPatternSchema,
  TypesIndexNameSchema,
  TypesMappingTypeMappingSchema,
  TypesUintSchema,
} from '../components'

const t = initTRPC.create()

export const textStructureRouter = t.router({
  getTextStructureFindFieldStructure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column_names: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          delimiter: Schema.optionalKey(Schema.String),
          documents_to_sample: TypesUintSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
          ecs_compatibility: TextStructureTypesEcsCompatibilityTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('disabled')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          field: TypesFieldSchema,
          format: Schema.optionalKey(TextStructureTypesFormatTypeSchema),
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          index: TypesIndexNameSchema,
          quote: Schema.optionalKey(Schema.String),
          should_trim_fields: Schema.optionalKey(Schema.Boolean),
          should_parse_recursively: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('25s'))),
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
          timestamp_format: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          charset: Schema.String,
          ecs_compatibility: Schema.optionalKey(TextStructureTypesEcsCompatibilityTypeSchema),
          field_stats: Schema.Record(Schema.String, TextStructureTypesFieldStatSchema),
          format: TextStructureTypesFormatTypeSchema,
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          java_timestamp_formats: Schema.optionalKey(Schema.Array(Schema.String)),
          joda_timestamp_formats: Schema.optionalKey(Schema.Array(Schema.String)),
          ingest_pipeline: IngestTypesPipelineConfigSchema,
          mappings: TypesMappingTypeMappingSchema,
          multiline_start_pattern: Schema.optionalKey(Schema.String),
          need_client_timezone: Schema.Boolean,
          num_lines_analyzed: Schema.Number,
          num_messages_analyzed: Schema.Number,
          sample_start: Schema.String,
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTextStructureFindMessageStructure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column_names: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          delimiter: Schema.optionalKey(Schema.String),
          ecs_compatibility: TextStructureTypesEcsCompatibilityTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('disabled')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          format: Schema.optionalKey(TextStructureTypesFormatTypeSchema),
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          quote: Schema.optionalKey(Schema.String),
          should_trim_fields: Schema.optionalKey(Schema.Boolean),
          should_parse_recursively: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('25s'))),
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
          timestamp_format: Schema.optionalKey(Schema.String),
          messages: Schema.Array(Schema.String).annotate({
            description: 'The list of messages you want to analyze.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          charset: Schema.String,
          ecs_compatibility: Schema.optionalKey(TextStructureTypesEcsCompatibilityTypeSchema),
          field_stats: Schema.Record(Schema.String, TextStructureTypesFieldStatSchema),
          format: TextStructureTypesFormatTypeSchema,
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          java_timestamp_formats: Schema.optionalKey(Schema.Array(Schema.String)),
          joda_timestamp_formats: Schema.optionalKey(Schema.Array(Schema.String)),
          ingest_pipeline: IngestTypesPipelineConfigSchema,
          mappings: TypesMappingTypeMappingSchema,
          multiline_start_pattern: Schema.optionalKey(Schema.String),
          need_client_timezone: Schema.Boolean,
          num_lines_analyzed: Schema.Number,
          num_messages_analyzed: Schema.Number,
          sample_start: Schema.String,
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureFindMessageStructure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column_names: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          delimiter: Schema.optionalKey(Schema.String),
          ecs_compatibility: TextStructureTypesEcsCompatibilityTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('disabled')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          format: Schema.optionalKey(TextStructureTypesFormatTypeSchema),
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          quote: Schema.optionalKey(Schema.String),
          should_trim_fields: Schema.optionalKey(Schema.Boolean),
          should_parse_recursively: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('25s'))),
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
          timestamp_format: Schema.optionalKey(Schema.String),
          messages: Schema.Array(Schema.String).annotate({
            description: 'The list of messages you want to analyze.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          charset: Schema.String,
          ecs_compatibility: Schema.optionalKey(TextStructureTypesEcsCompatibilityTypeSchema),
          field_stats: Schema.Record(Schema.String, TextStructureTypesFieldStatSchema),
          format: TextStructureTypesFormatTypeSchema,
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          java_timestamp_formats: Schema.optionalKey(Schema.Array(Schema.String)),
          joda_timestamp_formats: Schema.optionalKey(Schema.Array(Schema.String)),
          ingest_pipeline: IngestTypesPipelineConfigSchema,
          mappings: TypesMappingTypeMappingSchema,
          multiline_start_pattern: Schema.optionalKey(Schema.String),
          need_client_timezone: Schema.Boolean,
          num_lines_analyzed: Schema.Number,
          num_messages_analyzed: Schema.Number,
          sample_start: Schema.String,
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureFindStructure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          charset: Schema.optionalKey(Schema.String),
          column_names: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          ),
          delimiter: Schema.optionalKey(Schema.String),
          ecs_compatibility: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('disabled')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          format: Schema.optionalKey(TextStructureFindStructureFindStructureFormatSchema),
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          has_header_row: Schema.optionalKey(Schema.Boolean),
          line_merge_size_limit: TypesUintSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(10000)),
          ),
          lines_to_sample: TypesUintSchema.pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          quote: Schema.optionalKey(Schema.String),
          should_trim_fields: Schema.optionalKey(Schema.Boolean),
          should_parse_recursively: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('25s'))),
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
          timestamp_format: Schema.optionalKey(Schema.String),
          body: Schema.Array(Schema.Struct({})),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          charset: Schema.String.annotate({
            description: 'The character encoding used to parse the text.',
          }),
          has_header_row: Schema.optionalKey(Schema.Boolean),
          has_byte_order_marker: Schema.Boolean.annotate({
            description:
              'For UTF character encodings, it indicates whether the text begins with a byte order marker.',
          }),
          format: Schema.String.annotate({
            description:
              'Valid values include `ndjson`, `xml`, `delimited`, and `semi_structured_text`.',
          }),
          field_stats: Schema.Record(Schema.String, TextStructureTypesFieldStatSchema).annotate({
            description:
              'The most common values of each field, plus basic numeric statistics for the numeric `page_count` field.\nThis information may provide clues that the data needs to be cleaned or transformed prior to use by other Elastic Stack functionality.',
          }),
          sample_start: Schema.String.annotate({
            description:
              'The first two messages in the text verbatim.\nThis may help diagnose parse errors or accidental uploads of the wrong text.',
          }),
          num_messages_analyzed: Schema.Number.annotate({
            description:
              'The number of distinct messages the lines contained.\nFor NDJSON, this value is the same as `num_lines_analyzed`.\nFor other text formats, messages can span several lines.',
          }),
          mappings: TypesMappingTypeMappingSchema.annotate({
            description:
              'Some suitable mappings for an index into which the data could be ingested.',
          }),
          quote: Schema.optionalKey(Schema.String),
          delimiter: Schema.optionalKey(Schema.String),
          need_client_timezone: Schema.Boolean.annotate({
            description:
              'If a timestamp format is detected that does not include a timezone, `need_client_timezone` is `true`.\nThe server that parses the text must therefore be told the correct timezone by the client.',
          }),
          num_lines_analyzed: Schema.Number.annotate({
            description: 'The number of lines of the text that were analyzed.',
          }),
          column_names: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'If `format` is `delimited`, the `column_names` field lists the column names in the order they appear in the sample.',
            }),
          ),
          explanation: Schema.optionalKey(Schema.Array(Schema.String)),
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          multiline_start_pattern: Schema.optionalKey(Schema.String),
          exclude_lines_pattern: Schema.optionalKey(Schema.String),
          java_timestamp_formats: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The Java time formats recognized in the time fields.\nElasticsearch mappings and ingest pipelines use this format.',
            }),
          ),
          joda_timestamp_formats: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Information that is used to tell Logstash how to parse timestamps.',
            }),
          ),
          timestamp_field: Schema.optionalKey(
            TypesFieldSchema.annotate({
              description:
                'The field considered most likely to be the primary timestamp of each document.',
            }),
          ),
          should_trim_fields: Schema.optionalKey(Schema.Boolean),
          ingest_pipeline: IngestTypesPipelineConfigSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTextStructureTestGrokPattern: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecs_compatibility: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('disabled')),
          ),
          grok_pattern: TypesGrokPatternSchema.annotate({
            description: 'The Grok pattern to run on the text.',
          }),
          text: Schema.Array(Schema.String).annotate({
            description: 'The lines of text to run the Grok pattern on.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ matches: Schema.Array(TextStructureTestGrokPatternMatchedTextSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureTestGrokPattern: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecs_compatibility: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('disabled')),
          ),
          grok_pattern: TypesGrokPatternSchema.annotate({
            description: 'The Grok pattern to run on the text.',
          }),
          text: Schema.Array(Schema.String).annotate({
            description: 'The lines of text to run the Grok pattern on.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ matches: Schema.Array(TextStructureTestGrokPatternMatchedTextSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
