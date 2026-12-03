import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        column_names: v.optional(v.union([v.string(), v.array(v.string())])),
        delimiter: v.optional(v.string()),
        documents_to_sample: v.optional(TypesUintSchema, 1000),
        ecs_compatibility: v.optional(TextStructureTypesEcsCompatibilityTypeSchema, 'disabled'),
        explain: v.optional(v.boolean(), false),
        field: TypesFieldSchema,
        format: v.optional(TextStructureTypesFormatTypeSchema),
        grok_pattern: v.optional(TypesGrokPatternSchema),
        index: TypesIndexNameSchema,
        quote: v.optional(v.string()),
        should_trim_fields: v.optional(v.boolean()),
        should_parse_recursively: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '25s'),
        timestamp_field: v.optional(TypesFieldSchema),
        timestamp_format: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        charset: v.string(),
        ecs_compatibility: v.optional(TextStructureTypesEcsCompatibilityTypeSchema),
        field_stats: v.record(v.string(), TextStructureTypesFieldStatSchema),
        format: TextStructureTypesFormatTypeSchema,
        grok_pattern: v.optional(TypesGrokPatternSchema),
        java_timestamp_formats: v.optional(v.array(v.string())),
        joda_timestamp_formats: v.optional(v.array(v.string())),
        ingest_pipeline: IngestTypesPipelineConfigSchema,
        mappings: TypesMappingTypeMappingSchema,
        multiline_start_pattern: v.optional(v.string()),
        need_client_timezone: v.boolean(),
        num_lines_analyzed: v.number(),
        num_messages_analyzed: v.number(),
        sample_start: v.string(),
        timestamp_field: v.optional(TypesFieldSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTextStructureFindMessageStructure: t.procedure
    .input(
      v.object({
        column_names: v.optional(v.union([v.string(), v.array(v.string())])),
        delimiter: v.optional(v.string()),
        ecs_compatibility: v.optional(TextStructureTypesEcsCompatibilityTypeSchema, 'disabled'),
        explain: v.optional(v.boolean(), false),
        format: v.optional(TextStructureTypesFormatTypeSchema),
        grok_pattern: v.optional(TypesGrokPatternSchema),
        quote: v.optional(v.string()),
        should_trim_fields: v.optional(v.boolean()),
        should_parse_recursively: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '25s'),
        timestamp_field: v.optional(TypesFieldSchema),
        timestamp_format: v.optional(v.string()),
        messages: v.pipe(
          v.array(v.string()),
          v.description('The list of messages you want to analyze.'),
        ),
      }),
    )
    .output(
      v.object({
        charset: v.string(),
        ecs_compatibility: v.optional(TextStructureTypesEcsCompatibilityTypeSchema),
        field_stats: v.record(v.string(), TextStructureTypesFieldStatSchema),
        format: TextStructureTypesFormatTypeSchema,
        grok_pattern: v.optional(TypesGrokPatternSchema),
        java_timestamp_formats: v.optional(v.array(v.string())),
        joda_timestamp_formats: v.optional(v.array(v.string())),
        ingest_pipeline: IngestTypesPipelineConfigSchema,
        mappings: TypesMappingTypeMappingSchema,
        multiline_start_pattern: v.optional(v.string()),
        need_client_timezone: v.boolean(),
        num_lines_analyzed: v.number(),
        num_messages_analyzed: v.number(),
        sample_start: v.string(),
        timestamp_field: v.optional(TypesFieldSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureFindMessageStructure: t.procedure
    .input(
      v.object({
        column_names: v.optional(v.union([v.string(), v.array(v.string())])),
        delimiter: v.optional(v.string()),
        ecs_compatibility: v.optional(TextStructureTypesEcsCompatibilityTypeSchema, 'disabled'),
        explain: v.optional(v.boolean(), false),
        format: v.optional(TextStructureTypesFormatTypeSchema),
        grok_pattern: v.optional(TypesGrokPatternSchema),
        quote: v.optional(v.string()),
        should_trim_fields: v.optional(v.boolean()),
        should_parse_recursively: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '25s'),
        timestamp_field: v.optional(TypesFieldSchema),
        timestamp_format: v.optional(v.string()),
        messages: v.pipe(
          v.array(v.string()),
          v.description('The list of messages you want to analyze.'),
        ),
      }),
    )
    .output(
      v.object({
        charset: v.string(),
        ecs_compatibility: v.optional(TextStructureTypesEcsCompatibilityTypeSchema),
        field_stats: v.record(v.string(), TextStructureTypesFieldStatSchema),
        format: TextStructureTypesFormatTypeSchema,
        grok_pattern: v.optional(TypesGrokPatternSchema),
        java_timestamp_formats: v.optional(v.array(v.string())),
        joda_timestamp_formats: v.optional(v.array(v.string())),
        ingest_pipeline: IngestTypesPipelineConfigSchema,
        mappings: TypesMappingTypeMappingSchema,
        multiline_start_pattern: v.optional(v.string()),
        need_client_timezone: v.boolean(),
        num_lines_analyzed: v.number(),
        num_messages_analyzed: v.number(),
        sample_start: v.string(),
        timestamp_field: v.optional(TypesFieldSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureFindStructure: t.procedure
    .input(
      v.object({
        charset: v.optional(v.string()),
        column_names: v.optional(v.union([v.string(), v.array(v.string())])),
        delimiter: v.optional(v.string()),
        ecs_compatibility: v.optional(v.string(), 'disabled'),
        explain: v.optional(v.boolean(), false),
        format: v.optional(TextStructureFindStructureFindStructureFormatSchema),
        grok_pattern: v.optional(TypesGrokPatternSchema),
        has_header_row: v.optional(v.boolean()),
        line_merge_size_limit: v.optional(TypesUintSchema, 10000),
        lines_to_sample: v.optional(TypesUintSchema, 1000),
        quote: v.optional(v.string()),
        should_trim_fields: v.optional(v.boolean()),
        should_parse_recursively: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '25s'),
        timestamp_field: v.optional(TypesFieldSchema),
        timestamp_format: v.optional(v.string()),
        body: v.array(v.object({})),
      }),
    )
    .output(
      v.object({
        charset: v.pipe(
          v.string(),
          v.description('The character encoding used to parse the text.'),
        ),
        has_header_row: v.optional(v.boolean()),
        has_byte_order_marker: v.pipe(
          v.boolean(),
          v.description(
            'For UTF character encodings, it indicates whether the text begins with a byte order marker.',
          ),
        ),
        format: v.pipe(
          v.string(),
          v.description(
            'Valid values include `ndjson`, `xml`, `delimited`, and `semi_structured_text`.',
          ),
        ),
        field_stats: v.pipe(
          v.record(v.string(), TextStructureTypesFieldStatSchema),
          v.description(
            'The most common values of each field, plus basic numeric statistics for the numeric `page_count` field.\nThis information may provide clues that the data needs to be cleaned or transformed prior to use by other Elastic Stack functionality.',
          ),
        ),
        sample_start: v.pipe(
          v.string(),
          v.description(
            'The first two messages in the text verbatim.\nThis may help diagnose parse errors or accidental uploads of the wrong text.',
          ),
        ),
        num_messages_analyzed: v.pipe(
          v.number(),
          v.description(
            'The number of distinct messages the lines contained.\nFor NDJSON, this value is the same as `num_lines_analyzed`.\nFor other text formats, messages can span several lines.',
          ),
        ),
        mappings: v.pipe(
          TypesMappingTypeMappingSchema,
          v.description(
            'Some suitable mappings for an index into which the data could be ingested.',
          ),
        ),
        quote: v.optional(v.string()),
        delimiter: v.optional(v.string()),
        need_client_timezone: v.pipe(
          v.boolean(),
          v.description(
            'If a timestamp format is detected that does not include a timezone, `need_client_timezone` is `true`.\nThe server that parses the text must therefore be told the correct timezone by the client.',
          ),
        ),
        num_lines_analyzed: v.pipe(
          v.number(),
          v.description('The number of lines of the text that were analyzed.'),
        ),
        column_names: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'If `format` is `delimited`, the `column_names` field lists the column names in the order they appear in the sample.',
            ),
          ),
        ),
        explanation: v.optional(v.array(v.string())),
        grok_pattern: v.optional(TypesGrokPatternSchema),
        multiline_start_pattern: v.optional(v.string()),
        exclude_lines_pattern: v.optional(v.string()),
        java_timestamp_formats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The Java time formats recognized in the time fields.\nElasticsearch mappings and ingest pipelines use this format.',
            ),
          ),
        ),
        joda_timestamp_formats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Information that is used to tell Logstash how to parse timestamps.'),
          ),
        ),
        timestamp_field: v.optional(
          v.pipe(
            TypesFieldSchema,
            v.description(
              'The field considered most likely to be the primary timestamp of each document.',
            ),
          ),
        ),
        should_trim_fields: v.optional(v.boolean()),
        ingest_pipeline: IngestTypesPipelineConfigSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTextStructureTestGrokPattern: t.procedure
    .input(
      v.object({
        ecs_compatibility: v.optional(v.string(), 'disabled'),
        grok_pattern: v.pipe(
          TypesGrokPatternSchema,
          v.description('The Grok pattern to run on the text.'),
        ),
        text: v.pipe(
          v.array(v.string()),
          v.description('The lines of text to run the Grok pattern on.'),
        ),
      }),
    )
    .output(v.object({ matches: v.array(TextStructureTestGrokPatternMatchedTextSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureTestGrokPattern: t.procedure
    .input(
      v.object({
        ecs_compatibility: v.optional(v.string(), 'disabled'),
        grok_pattern: v.pipe(
          TypesGrokPatternSchema,
          v.description('The Grok pattern to run on the text.'),
        ),
        text: v.pipe(
          v.array(v.string()),
          v.description('The lines of text to run the Grok pattern on.'),
        ),
      }),
    )
    .output(v.object({ matches: v.array(TextStructureTestGrokPatternMatchedTextSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
