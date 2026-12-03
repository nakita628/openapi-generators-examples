import { os } from '@orpc/server'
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
    v.object({
      column_names: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      delimiter: v.optional(v.string()),
      documents_to_sample: v.optional(
        v.pipe(v.optional(TypesUintSchema, '1000'), v.metadata({ default: 1000 })),
      ),
      ecs_compatibility: v.optional(
        v.optional(TextStructureTypesEcsCompatibilityTypeSchema, 'disabled'),
      ),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      field: TypesFieldSchema,
      format: v.optional(TextStructureTypesFormatTypeSchema),
      grok_pattern: v.optional(TypesGrokPatternSchema),
      index: TypesIndexNameSchema,
      quote: v.optional(v.string()),
      should_trim_fields: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      should_parse_recursively: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '25s')),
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
    v.object({
      column_names: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      delimiter: v.optional(v.string()),
      ecs_compatibility: v.optional(
        v.optional(TextStructureTypesEcsCompatibilityTypeSchema, 'disabled'),
      ),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      format: v.optional(TextStructureTypesFormatTypeSchema),
      grok_pattern: v.optional(TypesGrokPatternSchema),
      quote: v.optional(v.string()),
      should_trim_fields: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      should_parse_recursively: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '25s')),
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
    v.object({
      column_names: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      delimiter: v.optional(v.string()),
      ecs_compatibility: v.optional(
        v.optional(TextStructureTypesEcsCompatibilityTypeSchema, 'disabled'),
      ),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      format: v.optional(TextStructureTypesFormatTypeSchema),
      grok_pattern: v.optional(TypesGrokPatternSchema),
      quote: v.optional(v.string()),
      should_trim_fields: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      should_parse_recursively: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '25s')),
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
    v.object({
      charset: v.optional(v.string()),
      column_names: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      delimiter: v.optional(v.string()),
      ecs_compatibility: v.optional(v.optional(v.string(), 'disabled')),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      format: v.optional(TextStructureFindStructureFindStructureFormatSchema),
      grok_pattern: v.optional(TypesGrokPatternSchema),
      has_header_row: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      line_merge_size_limit: v.optional(
        v.pipe(v.optional(TypesUintSchema, '10000'), v.metadata({ default: 10000 })),
      ),
      lines_to_sample: v.optional(
        v.pipe(v.optional(TypesUintSchema, '1000'), v.metadata({ default: 1000 })),
      ),
      quote: v.optional(v.string()),
      should_trim_fields: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      should_parse_recursively: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '25s')),
      timestamp_field: v.optional(TypesFieldSchema),
      timestamp_format: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      charset: v.pipe(v.string(), v.description('The character encoding used to parse the text.')),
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
        v.description('Some suitable mappings for an index into which the data could be ingested.'),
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
    v.object({
      ecs_compatibility: v.optional(v.optional(v.string(), 'disabled')),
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
    v.object({
      ecs_compatibility: v.optional(v.optional(v.string(), 'disabled')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
