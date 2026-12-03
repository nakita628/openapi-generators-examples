import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'column_names?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'delimiter?': type('string'),
      'documents_to_sample?': TypesUintSchema,
      'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      field: TypesFieldSchema,
      'format?': TextStructureTypesFormatTypeSchema,
      'grok_pattern?': TypesGrokPatternSchema,
      index: TypesIndexNameSchema,
      'quote?': type('string'),
      'should_trim_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'should_parse_recursively?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'timeout?': TypesDurationSchema,
      'timestamp_field?': TypesFieldSchema,
      'timestamp_format?': type('string'),
    }),
  )
  .output(
    type({
      charset: 'string',
      'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
      field_stats: type({ '[string]': TextStructureTypesFieldStatSchema }),
      format: TextStructureTypesFormatTypeSchema,
      'grok_pattern?': TypesGrokPatternSchema,
      'java_timestamp_formats?': 'string[]',
      'joda_timestamp_formats?': 'string[]',
      ingest_pipeline: IngestTypesPipelineConfigSchema,
      mappings: TypesMappingTypeMappingSchema,
      'multiline_start_pattern?': 'string',
      need_client_timezone: 'boolean',
      num_lines_analyzed: 'number',
      num_messages_analyzed: 'number',
      sample_start: 'string',
      'timestamp_field?': TypesFieldSchema,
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
    type({
      'column_names?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'delimiter?': type('string'),
      'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': TextStructureTypesFormatTypeSchema,
      'grok_pattern?': TypesGrokPatternSchema,
      'quote?': type('string'),
      'should_trim_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'should_parse_recursively?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'timeout?': TypesDurationSchema,
      'timestamp_field?': TypesFieldSchema,
      'timestamp_format?': type('string'),
      messages: type('string[]').describe('The list of messages you want to analyze.'),
    }),
  )
  .output(
    type({
      charset: 'string',
      'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
      field_stats: type({ '[string]': TextStructureTypesFieldStatSchema }),
      format: TextStructureTypesFormatTypeSchema,
      'grok_pattern?': TypesGrokPatternSchema,
      'java_timestamp_formats?': 'string[]',
      'joda_timestamp_formats?': 'string[]',
      ingest_pipeline: IngestTypesPipelineConfigSchema,
      mappings: TypesMappingTypeMappingSchema,
      'multiline_start_pattern?': 'string',
      need_client_timezone: 'boolean',
      num_lines_analyzed: 'number',
      num_messages_analyzed: 'number',
      sample_start: 'string',
      'timestamp_field?': TypesFieldSchema,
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
    type({
      'column_names?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'delimiter?': type('string'),
      'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': TextStructureTypesFormatTypeSchema,
      'grok_pattern?': TypesGrokPatternSchema,
      'quote?': type('string'),
      'should_trim_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'should_parse_recursively?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'timeout?': TypesDurationSchema,
      'timestamp_field?': TypesFieldSchema,
      'timestamp_format?': type('string'),
      messages: type('string[]').describe('The list of messages you want to analyze.'),
    }),
  )
  .output(
    type({
      charset: 'string',
      'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
      field_stats: type({ '[string]': TextStructureTypesFieldStatSchema }),
      format: TextStructureTypesFormatTypeSchema,
      'grok_pattern?': TypesGrokPatternSchema,
      'java_timestamp_formats?': 'string[]',
      'joda_timestamp_formats?': 'string[]',
      ingest_pipeline: IngestTypesPipelineConfigSchema,
      mappings: TypesMappingTypeMappingSchema,
      'multiline_start_pattern?': 'string',
      need_client_timezone: 'boolean',
      num_lines_analyzed: 'number',
      num_messages_analyzed: 'number',
      sample_start: 'string',
      'timestamp_field?': TypesFieldSchema,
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
    type({
      'charset?': type('string'),
      'column_names?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'delimiter?': type('string'),
      'ecs_compatibility?': type('string'),
      'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'format?': TextStructureFindStructureFindStructureFormatSchema,
      'grok_pattern?': TypesGrokPatternSchema,
      'has_header_row?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'line_merge_size_limit?': TypesUintSchema,
      'lines_to_sample?': TypesUintSchema,
      'quote?': type('string'),
      'should_trim_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'should_parse_recursively?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'timeout?': TypesDurationSchema,
      'timestamp_field?': TypesFieldSchema,
      'timestamp_format?': type('string'),
    }),
  )
  .output(
    type({
      charset: type('string').describe('The character encoding used to parse the text.'),
      'has_header_row?': 'boolean',
      has_byte_order_marker: type('boolean').describe(
        'For UTF character encodings, it indicates whether the text begins with a byte order marker.',
      ),
      format: type('string').describe(
        'Valid values include `ndjson`, `xml`, `delimited`, and `semi_structured_text`.',
      ),
      field_stats: type({ '[string]': TextStructureTypesFieldStatSchema }).describe(
        'The most common values of each field, plus basic numeric statistics for the numeric `page_count` field.\nThis information may provide clues that the data needs to be cleaned or transformed prior to use by other Elastic Stack functionality.',
      ),
      sample_start: type('string').describe(
        'The first two messages in the text verbatim.\nThis may help diagnose parse errors or accidental uploads of the wrong text.',
      ),
      num_messages_analyzed: type('number').describe(
        'The number of distinct messages the lines contained.\nFor NDJSON, this value is the same as `num_lines_analyzed`.\nFor other text formats, messages can span several lines.',
      ),
      mappings: TypesMappingTypeMappingSchema.describe(
        'Some suitable mappings for an index into which the data could be ingested.',
      ),
      'quote?': 'string',
      'delimiter?': 'string',
      need_client_timezone: type('boolean').describe(
        'If a timestamp format is detected that does not include a timezone, `need_client_timezone` is `true`.\nThe server that parses the text must therefore be told the correct timezone by the client.',
      ),
      num_lines_analyzed: type('number').describe(
        'The number of lines of the text that were analyzed.',
      ),
      'column_names?': type('string[]').describe(
        'If `format` is `delimited`, the `column_names` field lists the column names in the order they appear in the sample.',
      ),
      'explanation?': 'string[]',
      'grok_pattern?': TypesGrokPatternSchema,
      'multiline_start_pattern?': 'string',
      'exclude_lines_pattern?': 'string',
      'java_timestamp_formats?': type('string[]').describe(
        'The Java time formats recognized in the time fields.\nElasticsearch mappings and ingest pipelines use this format.',
      ),
      'joda_timestamp_formats?': type('string[]').describe(
        'Information that is used to tell Logstash how to parse timestamps.',
      ),
      'timestamp_field?': TypesFieldSchema.describe(
        'The field considered most likely to be the primary timestamp of each document.',
      ),
      'should_trim_fields?': 'boolean',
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
    type({
      'ecs_compatibility?': type('string'),
      grok_pattern: TypesGrokPatternSchema.describe('The Grok pattern to run on the text.'),
      text: type('string[]').describe('The lines of text to run the Grok pattern on.'),
    }),
  )
  .output(type({ matches: type(TextStructureTestGrokPatternMatchedTextSchema).array() }))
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
    type({
      'ecs_compatibility?': type('string'),
      grok_pattern: TypesGrokPatternSchema.describe('The Grok pattern to run on the text.'),
      text: type('string[]').describe('The lines of text to run the Grok pattern on.'),
    }),
  )
  .output(type({ matches: type(TextStructureTestGrokPatternMatchedTextSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
