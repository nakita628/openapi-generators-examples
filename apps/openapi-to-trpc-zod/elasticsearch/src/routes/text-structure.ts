import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        column_names: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        delimiter: z.string().exactOptional(),
        documents_to_sample: TypesUintSchema.default(1000).exactOptional(),
        ecs_compatibility:
          TextStructureTypesEcsCompatibilityTypeSchema.default('disabled').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        field: TypesFieldSchema,
        format: TextStructureTypesFormatTypeSchema.exactOptional(),
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        index: TypesIndexNameSchema,
        quote: z.string().exactOptional(),
        should_trim_fields: z.boolean().exactOptional(),
        should_parse_recursively: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('25s').exactOptional(),
        timestamp_field: TypesFieldSchema.exactOptional(),
        timestamp_format: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        charset: z.string(),
        ecs_compatibility: TextStructureTypesEcsCompatibilityTypeSchema.exactOptional(),
        field_stats: z.record(z.string(), TextStructureTypesFieldStatSchema),
        format: TextStructureTypesFormatTypeSchema,
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        java_timestamp_formats: z.array(z.string()).exactOptional(),
        joda_timestamp_formats: z.array(z.string()).exactOptional(),
        ingest_pipeline: IngestTypesPipelineConfigSchema,
        mappings: TypesMappingTypeMappingSchema,
        multiline_start_pattern: z.string().exactOptional(),
        need_client_timezone: z.boolean(),
        num_lines_analyzed: z.number(),
        num_messages_analyzed: z.number(),
        sample_start: z.string(),
        timestamp_field: TypesFieldSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTextStructureFindMessageStructure: t.procedure
    .input(
      z.object({
        column_names: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        delimiter: z.string().exactOptional(),
        ecs_compatibility:
          TextStructureTypesEcsCompatibilityTypeSchema.default('disabled').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        format: TextStructureTypesFormatTypeSchema.exactOptional(),
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        quote: z.string().exactOptional(),
        should_trim_fields: z.boolean().exactOptional(),
        should_parse_recursively: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('25s').exactOptional(),
        timestamp_field: TypesFieldSchema.exactOptional(),
        timestamp_format: z.string().exactOptional(),
        messages: z
          .array(z.string())
          .meta({ description: 'The list of messages you want to analyze.' }),
      }),
    )
    .output(
      z.object({
        charset: z.string(),
        ecs_compatibility: TextStructureTypesEcsCompatibilityTypeSchema.exactOptional(),
        field_stats: z.record(z.string(), TextStructureTypesFieldStatSchema),
        format: TextStructureTypesFormatTypeSchema,
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        java_timestamp_formats: z.array(z.string()).exactOptional(),
        joda_timestamp_formats: z.array(z.string()).exactOptional(),
        ingest_pipeline: IngestTypesPipelineConfigSchema,
        mappings: TypesMappingTypeMappingSchema,
        multiline_start_pattern: z.string().exactOptional(),
        need_client_timezone: z.boolean(),
        num_lines_analyzed: z.number(),
        num_messages_analyzed: z.number(),
        sample_start: z.string(),
        timestamp_field: TypesFieldSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureFindMessageStructure: t.procedure
    .input(
      z.object({
        column_names: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        delimiter: z.string().exactOptional(),
        ecs_compatibility:
          TextStructureTypesEcsCompatibilityTypeSchema.default('disabled').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        format: TextStructureTypesFormatTypeSchema.exactOptional(),
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        quote: z.string().exactOptional(),
        should_trim_fields: z.boolean().exactOptional(),
        should_parse_recursively: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('25s').exactOptional(),
        timestamp_field: TypesFieldSchema.exactOptional(),
        timestamp_format: z.string().exactOptional(),
        messages: z
          .array(z.string())
          .meta({ description: 'The list of messages you want to analyze.' }),
      }),
    )
    .output(
      z.object({
        charset: z.string(),
        ecs_compatibility: TextStructureTypesEcsCompatibilityTypeSchema.exactOptional(),
        field_stats: z.record(z.string(), TextStructureTypesFieldStatSchema),
        format: TextStructureTypesFormatTypeSchema,
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        java_timestamp_formats: z.array(z.string()).exactOptional(),
        joda_timestamp_formats: z.array(z.string()).exactOptional(),
        ingest_pipeline: IngestTypesPipelineConfigSchema,
        mappings: TypesMappingTypeMappingSchema,
        multiline_start_pattern: z.string().exactOptional(),
        need_client_timezone: z.boolean(),
        num_lines_analyzed: z.number(),
        num_messages_analyzed: z.number(),
        sample_start: z.string(),
        timestamp_field: TypesFieldSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureFindStructure: t.procedure
    .input(
      z.object({
        charset: z.string().exactOptional(),
        column_names: z.xor([z.string(), z.array(z.string())]).exactOptional(),
        delimiter: z.string().exactOptional(),
        ecs_compatibility: z.string().default('disabled').exactOptional(),
        explain: z.boolean().default(false).exactOptional(),
        format: TextStructureFindStructureFindStructureFormatSchema.exactOptional(),
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        has_header_row: z.boolean().exactOptional(),
        line_merge_size_limit: TypesUintSchema.default(10000).exactOptional(),
        lines_to_sample: TypesUintSchema.default(1000).exactOptional(),
        quote: z.string().exactOptional(),
        should_trim_fields: z.boolean().exactOptional(),
        should_parse_recursively: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('25s').exactOptional(),
        timestamp_field: TypesFieldSchema.exactOptional(),
        timestamp_format: z.string().exactOptional(),
        body: z.array(z.object({})),
      }),
    )
    .output(
      z.object({
        charset: z.string().meta({ description: 'The character encoding used to parse the text.' }),
        has_header_row: z.boolean().exactOptional(),
        has_byte_order_marker: z
          .boolean()
          .meta({
            description:
              'For UTF character encodings, it indicates whether the text begins with a byte order marker.',
          }),
        format: z
          .string()
          .meta({
            description:
              'Valid values include `ndjson`, `xml`, `delimited`, and `semi_structured_text`.',
          }),
        field_stats: z
          .record(z.string(), TextStructureTypesFieldStatSchema)
          .meta({
            description:
              'The most common values of each field, plus basic numeric statistics for the numeric `page_count` field.\nThis information may provide clues that the data needs to be cleaned or transformed prior to use by other Elastic Stack functionality.',
          }),
        sample_start: z
          .string()
          .meta({
            description:
              'The first two messages in the text verbatim.\nThis may help diagnose parse errors or accidental uploads of the wrong text.',
          }),
        num_messages_analyzed: z
          .number()
          .meta({
            description:
              'The number of distinct messages the lines contained.\nFor NDJSON, this value is the same as `num_lines_analyzed`.\nFor other text formats, messages can span several lines.',
          }),
        mappings: TypesMappingTypeMappingSchema.meta({
          description: 'Some suitable mappings for an index into which the data could be ingested.',
        }),
        quote: z.string().exactOptional(),
        delimiter: z.string().exactOptional(),
        need_client_timezone: z
          .boolean()
          .meta({
            description:
              'If a timestamp format is detected that does not include a timezone, `need_client_timezone` is `true`.\nThe server that parses the text must therefore be told the correct timezone by the client.',
          }),
        num_lines_analyzed: z
          .number()
          .meta({ description: 'The number of lines of the text that were analyzed.' }),
        column_names: z
          .array(z.string())
          .meta({
            description:
              'If `format` is `delimited`, the `column_names` field lists the column names in the order they appear in the sample.',
          })
          .exactOptional(),
        explanation: z.array(z.string()).exactOptional(),
        grok_pattern: TypesGrokPatternSchema.exactOptional(),
        multiline_start_pattern: z.string().exactOptional(),
        exclude_lines_pattern: z.string().exactOptional(),
        java_timestamp_formats: z
          .array(z.string())
          .meta({
            description:
              'The Java time formats recognized in the time fields.\nElasticsearch mappings and ingest pipelines use this format.',
          })
          .exactOptional(),
        joda_timestamp_formats: z
          .array(z.string())
          .meta({
            description: 'Information that is used to tell Logstash how to parse timestamps.',
          })
          .exactOptional(),
        timestamp_field: TypesFieldSchema.meta({
          description:
            'The field considered most likely to be the primary timestamp of each document.',
        }).exactOptional(),
        should_trim_fields: z.boolean().exactOptional(),
        ingest_pipeline: IngestTypesPipelineConfigSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTextStructureTestGrokPattern: t.procedure
    .input(
      z.object({
        ecs_compatibility: z.string().default('disabled').exactOptional(),
        grok_pattern: TypesGrokPatternSchema.meta({
          description: 'The Grok pattern to run on the text.',
        }),
        text: z
          .array(z.string())
          .meta({ description: 'The lines of text to run the Grok pattern on.' }),
      }),
    )
    .output(z.object({ matches: z.array(TextStructureTestGrokPatternMatchedTextSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTextStructureTestGrokPattern: t.procedure
    .input(
      z.object({
        ecs_compatibility: z.string().default('disabled').exactOptional(),
        grok_pattern: TypesGrokPatternSchema.meta({
          description: 'The Grok pattern to run on the text.',
        }),
        text: z
          .array(z.string())
          .meta({ description: 'The lines of text to run the Grok pattern on.' }),
      }),
    )
    .output(z.object({ matches: z.array(TextStructureTestGrokPatternMatchedTextSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
