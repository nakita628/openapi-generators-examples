import { os } from '@orpc/server'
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

export const getTextStructureFindFieldStructure = os
  .route({
    method: 'GET',
    path: '/_text_structure/find_field_structure',
    tags: ['text_structure'],
    summary: 'Find the structure of a text field',
    description:
      'Find the structure of a text field in an Elasticsearch index.\n\nThis API provides a starting point for extracting further information from log messages already ingested into Elasticsearch.\nFor example, if you have ingested data into a very simple index that has just `@timestamp` and message fields, you can use this API to see what common structure exists in the message field.\n\nThe response from the API contains:\n\n* Sample messages.\n* Statistics that reveal the most common values for all fields detected within the text and basic numeric statistics for numeric fields.\n* Information about the structure of the text, which is useful when you write ingest configurations to index it or similarly formatted text.\n* Appropriate mappings for an Elasticsearch index, which you could use to ingest the text.\n\nAll this information can be calculated by the structure finder with no guidance.\nHowever, you can optionally override some of the decisions about the text structure by specifying one or more query parameters.\n\nIf the structure finder produces unexpected results, specify the `explain` query parameter and an explanation will appear in the response.\nIt helps determine why the returned structure was chosen.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
  })
  .input(
    z.object({
      column_names: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      delimiter: z.string().exactOptional(),
      documents_to_sample: TypesUintSchema.default(1000).exactOptional(),
      ecs_compatibility:
        TextStructureTypesEcsCompatibilityTypeSchema.default('disabled').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      field: TypesFieldSchema,
      format: TextStructureTypesFormatTypeSchema.exactOptional(),
      grok_pattern: TypesGrokPatternSchema.exactOptional(),
      index: TypesIndexNameSchema,
      quote: z.string().exactOptional(),
      should_trim_fields: z.stringbool().exactOptional(),
      should_parse_recursively: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTextStructureFindMessageStructure = os
  .route({
    method: 'GET',
    path: '/_text_structure/find_message_structure',
    tags: ['text_structure'],
    summary: 'Find the structure of text messages',
    description:
      'Find the structure of a list of text messages.\nThe messages must contain data that is suitable to be ingested into Elasticsearch.\n\nThis API provides a starting point for ingesting data into Elasticsearch in a format that is suitable for subsequent use with other Elastic Stack functionality.\nUse this API rather than the find text structure API if your input text has already been split up into separate messages by some other process.\n\nThe response from the API contains:\n\n* Sample messages.\n* Statistics that reveal the most common values for all fields detected within the text and basic numeric statistics for numeric fields.\n* Information about the structure of the text, which is useful when you write ingest configurations to index it or similarly formatted text.\nAppropriate mappings for an Elasticsearch index, which you could use to ingest the text.\n\nAll this information can be calculated by the structure finder with no guidance.\nHowever, you can optionally override some of the decisions about the text structure by specifying one or more query parameters.\n\nIf the structure finder produces unexpected results, specify the `explain` query parameter and an explanation will appear in the response.\nIt helps determine why the returned structure was chosen.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
  })
  .input(
    z.object({
      column_names: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      delimiter: z.string().exactOptional(),
      ecs_compatibility:
        TextStructureTypesEcsCompatibilityTypeSchema.default('disabled').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      format: TextStructureTypesFormatTypeSchema.exactOptional(),
      grok_pattern: TypesGrokPatternSchema.exactOptional(),
      quote: z.string().exactOptional(),
      should_trim_fields: z.stringbool().exactOptional(),
      should_parse_recursively: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTextStructureFindMessageStructure = os
  .route({
    method: 'POST',
    path: '/_text_structure/find_message_structure',
    tags: ['text_structure'],
    summary: 'Find the structure of text messages',
    description:
      'Find the structure of a list of text messages.\nThe messages must contain data that is suitable to be ingested into Elasticsearch.\n\nThis API provides a starting point for ingesting data into Elasticsearch in a format that is suitable for subsequent use with other Elastic Stack functionality.\nUse this API rather than the find text structure API if your input text has already been split up into separate messages by some other process.\n\nThe response from the API contains:\n\n* Sample messages.\n* Statistics that reveal the most common values for all fields detected within the text and basic numeric statistics for numeric fields.\n* Information about the structure of the text, which is useful when you write ingest configurations to index it or similarly formatted text.\nAppropriate mappings for an Elasticsearch index, which you could use to ingest the text.\n\nAll this information can be calculated by the structure finder with no guidance.\nHowever, you can optionally override some of the decisions about the text structure by specifying one or more query parameters.\n\nIf the structure finder produces unexpected results, specify the `explain` query parameter and an explanation will appear in the response.\nIt helps determine why the returned structure was chosen.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
  })
  .input(
    z.object({
      column_names: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      delimiter: z.string().exactOptional(),
      ecs_compatibility:
        TextStructureTypesEcsCompatibilityTypeSchema.default('disabled').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      format: TextStructureTypesFormatTypeSchema.exactOptional(),
      grok_pattern: TypesGrokPatternSchema.exactOptional(),
      quote: z.string().exactOptional(),
      should_trim_fields: z.stringbool().exactOptional(),
      should_parse_recursively: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTextStructureFindStructure = os
  .route({
    method: 'POST',
    path: '/_text_structure/find_structure',
    tags: ['text_structure'],
    summary: 'Find the structure of a text file',
    description:
      'The text file must contain data that is suitable to be ingested into Elasticsearch.\n\nThis API provides a starting point for ingesting data into Elasticsearch in a format that is suitable for subsequent use with other Elastic Stack functionality.\nUnlike other Elasticsearch endpoints, the data that is posted to this endpoint does not need to be UTF-8 encoded and in JSON format.\nIt must, however, be text; binary text formats are not currently supported.\nThe size is limited to the Elasticsearch HTTP receive buffer size, which defaults to 100 Mb.\n\nThe response from the API contains:\n\n* A couple of messages from the beginning of the text.\n* Statistics that reveal the most common values for all fields detected within the text and basic numeric statistics for numeric fields.\n* Information about the structure of the text, which is useful when you write ingest configurations to index it or similarly formatted text.\n* Appropriate mappings for an Elasticsearch index, which you could use to ingest the text.\n\nAll this information can be calculated by the structure finder with no guidance.\nHowever, you can optionally override some of the decisions about the text structure by specifying one or more query parameters.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
  })
  .input(
    z.object({
      charset: z.string().exactOptional(),
      column_names: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      delimiter: z.string().exactOptional(),
      ecs_compatibility: z.string().default('disabled').exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      format: TextStructureFindStructureFindStructureFormatSchema.exactOptional(),
      grok_pattern: TypesGrokPatternSchema.exactOptional(),
      has_header_row: z.stringbool().exactOptional(),
      line_merge_size_limit: TypesUintSchema.default(10000).exactOptional(),
      lines_to_sample: TypesUintSchema.default(1000).exactOptional(),
      quote: z.string().exactOptional(),
      should_trim_fields: z.stringbool().exactOptional(),
      should_parse_recursively: z.stringbool().default(false).exactOptional(),
      timeout: TypesDurationSchema.default('25s').exactOptional(),
      timestamp_field: TypesFieldSchema.exactOptional(),
      timestamp_format: z.string().exactOptional(),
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
        .meta({ description: 'Information that is used to tell Logstash how to parse timestamps.' })
        .exactOptional(),
      timestamp_field: TypesFieldSchema.meta({
        description:
          'The field considered most likely to be the primary timestamp of each document.',
      }).exactOptional(),
      should_trim_fields: z.boolean().exactOptional(),
      ingest_pipeline: IngestTypesPipelineConfigSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTextStructureTestGrokPattern = os
  .route({
    method: 'GET',
    path: '/_text_structure/test_grok_pattern',
    tags: ['text_structure'],
    summary: 'Test a Grok pattern',
    description:
      'Test a Grok pattern on one or more lines of text.\nThe API indicates whether the lines match the pattern together with the offsets and lengths of the matched substrings.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTextStructureTestGrokPattern = os
  .route({
    method: 'POST',
    path: '/_text_structure/test_grok_pattern',
    tags: ['text_structure'],
    summary: 'Test a Grok pattern',
    description:
      'Test a Grok pattern on one or more lines of text.\nThe API indicates whether the lines match the pattern together with the offsets and lengths of the matched substrings.\n\n## Required authorization\n\n* Cluster privileges: `monitor_text_structure`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
