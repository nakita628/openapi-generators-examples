import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const LanguageStatsSchema = Schema.Struct({
  alerts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of alerts for this language.',
      jsonSchemaExamples: [628],
    }),
  ),
  'analysis-date': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time the commit was analyzed.' }),
  ),
  'commit-date': Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time of the commit.' }),
  ),
  'commit-id': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The latest successfully analyzed commit for the language. All statistics refer to this commit.',
      jsonSchemaExamples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'],
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The short name for the language.',
      jsonSchemaExamples: ['javascript'],
    }),
  ),
  lines: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of lines of code for this language.',
      jsonSchemaExamples: [133298],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['success', 'failure', 'pending']).annotate({
      description: 'The status of the analysis of this language.',
      jsonSchemaExamples: ['success'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      alerts: 628,
      'analysis-date': '2000-01-23T04:56:07.000+00:00',
      'commit-date': '2000-01-23T04:56:07.000+00:00',
      'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
      language: 'javascript',
      lines: 133298,
      status: 'success',
    },
  ],
})

export type LanguageStatsSchema = Schema.Schema.Type<typeof LanguageStatsSchema>

export const ProjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The numeric identifier of the project.',
        jsonSchemaExamples: [1234567],
      }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the project.',
      jsonSchemaExamples: ['Apache Commons IO'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full URL of the project on LGTM.',
      jsonSchemaExamples: ['https://lgtm.example.com/projects/g/apache/commons-io'],
    }),
  ),
  'url-identifier': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL identifier of the project.',
      jsonSchemaExamples: ['g/apache/commons-io'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 1234567,
      name: 'Apache Commons IO',
      url: 'https://lgtm.example.com/projects/g/apache/commons-io',
      'url-identifier': 'g/apache/commons-io',
    },
  ],
})

export type ProjectSchema = Schema.Schema.Type<typeof ProjectSchema>

export const AnalysisSchema = Schema.Struct({
  'commit-id': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The commit identifier.\nThe commit identifier is included only if the same commit was successfully analyzed for all languages. A detailed breakdown of which commit was analyzed for each language is provided in the `languages` property.\n',
      jsonSchemaExamples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The analysis identifier.',
      jsonSchemaExamples: ['2e65208b2f1872634132566a1a0ce6392407297c'],
    }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(LanguageStatsSchema).annotate({ description: 'Per-language information.' }),
  ),
  'log-url': Schema.optionalKey(
    Schema.String.annotate({
      description: 'A page on LGTM to view the logs for this analysis.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/projects/g/yarnpkg/yarn/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
      ],
    }),
  ),
  project: Schema.optionalKey(ProjectSchema),
  'results-url': Schema.optionalKey(
    Schema.String.annotate({
      description: 'A page on LGTM to view the results of this analysis.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/projects/g/yarnpkg/yarn/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
      ],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
      id: '2e65208b2f1872634132566a1a0ce6392407297c',
      languages: [
        {
          alerts: 628,
          'analysis-date': '2000-01-23T04:56:07.000+00:00',
          'commit-date': '2000-01-23T04:56:07.000+00:00',
          'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
          language: 'javascript',
          lines: 133298,
          status: 'success',
        },
        {
          alerts: 628,
          'analysis-date': '2000-01-23T04:56:07.000+00:00',
          'commit-date': '2000-01-23T04:56:07.000+00:00',
          'commit-id': '04d7a2300feec9bbcc48185e370e3b5d3ae4da9d',
          language: 'javascript',
          lines: 133298,
          status: 'success',
        },
      ],
      'log-url':
        'https://lgtm.example.com/projects/g/yarnpkg/yarn/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
      project: {
        id: 1234567,
        name: 'Apache Commons IO',
        url: 'https://lgtm.example.com/projects/g/apache/commons-io',
        'url-identifier': 'g/apache/commons-io',
      },
      'results-url':
        'https://lgtm.example.com/projects/g/yarnpkg/yarn/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
    },
  ],
})

export type AnalysisSchema = Schema.Schema.Type<typeof AnalysisSchema>

export const QueryPropertiesSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `@id` of the query.',
      jsonSchemaExamples: ['js/incomplete-sanitization'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `@name` of the query.',
      jsonSchemaExamples: ['Incomplete string escaping or encoding'],
    }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The severity of the query.',
      jsonSchemaExamples: ['warning'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The `@tags` associated with the query.',
      jsonSchemaExamples: [['correctness', 'security', 'external/cwe/cwe-116']],
    }),
  ),
})

export type QueryPropertiesSchema = Schema.Schema.Type<typeof QueryPropertiesSchema>

export const QuerySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The numeric identifier of the query.',
        jsonSchemaExamples: [10000],
      }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [language code](https://lgtm.com/help/lgtm/analysis-faqs#which-languages-are-supported) of the query.',
      jsonSchemaExamples: ['javascript'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `@name` of the query.',
      jsonSchemaExamples: ['Incomplete string escaping or encoding'],
      jsonSchemaDeprecated: true,
    }),
  ),
  pack: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the query pack that contains the query.',
      jsonSchemaExamples: ['com.lgtm/javascript-queries'],
    }),
  ),
  properties: Schema.optionalKey(QueryPropertiesSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A page on LGTM to view the details of the query.',
      jsonSchemaExamples: ['https://lgtm.example.com/rules/1000774/'],
    }),
  ),
})

export type QuerySchema = Schema.Schema.Type<typeof QuerySchema>

export const CodereviewAlertsSchema = Schema.Struct({
  fixed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of alerts fixed by the patch for this query.',
      jsonSchemaExamples: [1],
    }),
  ),
  new: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of alerts introduced by the patch for this query.',
      jsonSchemaExamples: [0],
    }),
  ),
  query: Schema.optionalKey(QuerySchema),
})

export type CodereviewAlertsSchema = Schema.Schema.Type<typeof CodereviewAlertsSchema>

export const CodereviewLanguagesSchema = Schema.Struct({
  alerts: Schema.optionalKey(
    Schema.Array(CodereviewAlertsSchema).annotate({
      description: 'The list of added and fixed alerts per query for this language.',
    }),
  ),
  fixed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of alerts fixed by the patch for this language.',
      jsonSchemaExamples: [1],
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The language analyzed.',
      jsonSchemaExamples: ['javascript'],
    }),
  ),
  new: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of alerts introduced by the patch for this language.',
      jsonSchemaExamples: [0],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'failure', 'success']).annotate({
      description: 'The status for analysis of this language.',
      jsonSchemaExamples: ['success'],
    }),
  ),
  'status-message': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current state of analysis of this langauge. When available, a summary of analysis results.',
      jsonSchemaExamples: ['1 fixed alert'],
    }),
  ),
})

export type CodereviewLanguagesSchema = Schema.Schema.Type<typeof CodereviewLanguagesSchema>

export const CodeReviewSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the review.',
      jsonSchemaExamples: ['b45e291e7033460949ec986153c5416d22157d3e'],
    }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(CodereviewLanguagesSchema).annotate({
      description: 'Detailed information for each language analyzed.',
    }),
  ),
  'results-url': Schema.optionalKey(
    Schema.String.annotate({
      description: 'A page on LGTM to view the status and results of this code review.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
      ],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'failure', 'success']).annotate({
      description: 'The status of the code review.',
      jsonSchemaExamples: ['success'],
    }),
  ),
  'status-message': Schema.optionalKey(
    Schema.String.annotate({
      description: 'A summary of the current status of the code review.',
      jsonSchemaExamples: ['Analysis succeeded'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 'b45e291e7033460949ec986153c5416d22157d3e',
      languages: [
        {
          alerts: [{ fixed: 1, new: 0, query: { name: 'Incomplete string escaping or encoding' } }],
          fixed: 1,
          language: 'javascript',
          new: 0,
          status: 'success',
          'status-message': '1 fixed alert',
        },
      ],
      'results-url':
        'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
      status: 'success',
      'status-message': 'Analysis succeeded',
    },
  ],
})

export type CodeReviewSchema = Schema.Schema.Type<typeof CodeReviewSchema>

type HealthType = {
  description?: string
  details?: { [key: string]: HealthType }
  status?: 'UNKNOWN' | 'UP' | 'DOWN'
}

export const HealthSchema: Schema.Codec<HealthType, unknown> = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the status of the service.' }),
  ),
  details: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => HealthSchema),
    ).annotate({
      description:
        'Details of the health of the service. This contains information about the status of the components on which the service depends.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'UP', 'DOWN']).annotate({
      description: 'The status of the service.',
      jsonSchemaExamples: ['UP'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ description: 'description', details: {}, status: 'UP' }] })

export type HealthSchema = Schema.Schema.Type<typeof HealthSchema>

export const MeasurementSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when this metric was computed.' }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The value of this metric at the timestamp reported.' }),
  ),
}).annotate({
  jsonSchemaExamples: [{ timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 }],
})

export type MeasurementSchema = Schema.Schema.Type<typeof MeasurementSchema>

export const MetricSchema = Schema.Struct({
  measurements: Schema.optionalKey(
    Schema.Array(MeasurementSchema).annotate({
      description: 'A time series of values taken by the metric at different timestamps.',
    }),
  ),
  'metric-id': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier by which this metric is referenced in the API.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      measurements: [
        { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
        { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
      ],
      'metric-id': 'metric-id',
    },
  ],
})

export type MetricSchema = Schema.Schema.Type<typeof MetricSchema>

export const MetricNameSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name by which the metric is listed in the user interface.',
    }),
  ),
  'metric-id': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier by which this metric is referenced in the API.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ description: 'description', 'metric-id': 'metric-id' }] })

export type MetricNameSchema = Schema.Schema.Type<typeof MetricNameSchema>

export const MetricsListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(MetricNameSchema).annotate({
      description: 'The list of names and identifiers by which the metrics are referenced.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      data: [
        { description: 'description', 'metric-id': 'metric-id' },
        { description: 'description', 'metric-id': 'metric-id' },
      ],
    },
  ],
})

export type MetricsListSchema = Schema.Schema.Type<typeof MetricsListSchema>

export const QueryjobStatsSchema = Schema.Struct({
  failed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of projects for which the query failed.',
      jsonSchemaExamples: [1],
    }),
  ),
  pending: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of projects scheduled for execution but pending. For very large jobs, not all projects are scheduled at the same time. Therefore, this number might increase as more projects are scheduled. This means that `successful + failed + pending` might be smaller than the total number of project that will be analyzed.\n',
      jsonSchemaExamples: [1],
    }),
  ),
  'success-with-result': Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of projects for which the query returned results.',
      jsonSchemaExamples: [3],
    }),
  ),
  'success-without-result': Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of projects for which the query was successful but returned no results.',
      jsonSchemaExamples: [5],
    }),
  ),
  successful: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of projects for which the query completed succesfully. These are broken down further between the ones that have results (`success-with-result`) and the ones that do not (`success-without-result`): `successful = success-with-result + success-without-result`.\n',
      jsonSchemaExamples: [8],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { failed: 1, pending: 1, 'success-with-result': 3, 'success-without-result': 5, successful: 8 },
  ],
})

export type QueryjobStatsSchema = Schema.Schema.Type<typeof QueryjobStatsSchema>

export const QueryjobSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the QueryJob.',
      jsonSchemaExamples: ['b45e291e7033460949ec986153c5416d22157d3e'],
    }),
  ),
  'result-url': Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to view the result of the query job.',
      jsonSchemaExamples: [
        'https://lgtm.com/api/v1.0/query/b45e291e7033460949ec986153c5416d22157d3e',
      ],
    }),
  ),
  stats: Schema.optionalKey(QueryjobStatsSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 'b45e291e7033460949ec986153c5416d22157d3e',
      'result-url': 'https://lgtm.com/api/v1.0/query/b45e291e7033460949ec986153c5416d22157d3e',
      stats: {
        failed: 1,
        pending: 1,
        'success-with-result': 3,
        'success-without-result': 5,
        successful: 8,
      },
    },
  ],
})

export type QueryjobSchema = Schema.Schema.Type<typeof QueryjobSchema>

export const UploadSessionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the upload session',
      jsonSchemaExamples: ['0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL for uploading file content.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
      ],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      id: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
      url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
    },
  ],
})

export type UploadSessionSchema = Schema.Schema.Type<typeof UploadSessionSchema>

export const OperationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The identifier for the operation.',
        jsonSchemaExamples: [7654321],
      }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'done']).annotate({
      description: 'Status of the operation.',
      jsonSchemaExamples: ['pending'],
    }),
  ),
  'task-result': Schema.optionalKey(
    Schema.Union([AnalysisSchema, CodeReviewSchema, QueryjobSchema]),
  ),
  'task-result-url': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL for the result of the task. For some operations, included only on completion.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/api/v1.0/codereviews/b45e291e7033460949ec986153c5416d22157d3e',
      ],
    }),
  ),
  'task-type': Schema.Literals(['analysis', 'codereview', 'queryjob']),
  uploads: Schema.optionalKey(Schema.Record(Schema.String, UploadSessionSchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      id: 7654321,
      status: 'pending',
      'task-result': '',
      'task-result-url':
        'https://lgtm.example.com/api/v1.0/codereviews/b45e291e7033460949ec986153c5416d22157d3e',
      'task-type': 'analysis',
      uploads: {
        key: {
          id: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
          url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
        },
      },
    },
  ],
})

export type OperationSchema = Schema.Schema.Type<typeof OperationSchema>

export const ProjectLanguageStatsSchema = (() => {
  const M0 = LanguageStatsSchema
  const M1 = Schema.Struct({
    grade: Schema.optionalKey(
      Schema.Literals(['A+', 'A', 'B', 'C', 'D', 'E']).annotate({
        description: 'The grade of the code for this language.',
        jsonSchemaExamples: ['A+'],
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ProjectLanguageStatsSchema = Schema.Schema.Type<typeof ProjectLanguageStatsSchema>

export const ProjectDetailsSchema = (() => {
  const M0 = ProjectSchema
  const M1 = Schema.Struct({
    languages: Schema.optionalKey(
      Schema.Array(ProjectLanguageStatsSchema).annotate({
        description: 'Per-language information.',
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type ProjectDetailsSchema = Schema.Schema.Type<typeof ProjectDetailsSchema>

export const ProjectListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ProjectSchema).annotate({ description: 'A single page of projects.' }),
  ),
  nextPageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to retrieve the next page of projects. Omitted if there is no next page.',
      jsonSchemaExamples: [
        'https://lgtm.example.com/api/v1.0/projects?start=AVAIySnWtmGBpZjIb27kbrqB2uK2HIU0Zk9Sfh19ya8nxzA4GE5bv9LxVPSjQCwHKThqAADNvp17WuWBuBe8901G-ryeA2tLD6JZh8lue2IM0EuqsqB9Wk5BAM6T0lEnXA',
      ],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      data: [
        {
          id: 1234567,
          name: 'Apache Commons IO',
          url: 'https://lgtm.example.com/projects/g/apache/commons-io',
          'url-identifier': 'g/apache/commons-io',
        },
        {
          id: 1234567,
          name: 'Apache Commons IO',
          url: 'https://lgtm.example.com/projects/g/apache/commons-io',
          'url-identifier': 'g/apache/commons-io',
        },
      ],
      nextPageUrl:
        'https://lgtm.example.com/api/v1.0/projects?start=AVAIySnWtmGBpZjIb27kbrqB2uK2HIU0Zk9Sfh19ya8nxzA4GE5bv9LxVPSjQCwHKThqAADNvp17WuWBuBe8901G-ryeA2tLD6JZh8lue2IM0EuqsqB9Wk5BAM6T0lEnXA',
    },
  ],
})

export type ProjectListSchema = Schema.Schema.Type<typeof ProjectListSchema>

export const QueryResultEntrySchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String),
  line: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  value: Schema.optionalKey(Schema.String),
})

export type QueryResultEntrySchema = Schema.Schema.Type<typeof QueryResultEntrySchema>

export const QueryjobProjectResultsSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Columns returned by the query.' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(Schema.Array(QueryResultEntrySchema)).annotate({
      description: 'Results of the query divided by row.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for retrieving the next part of the results (if applicable).',
    }),
  ),
  project: Schema.optionalKey(ProjectSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      columns: ['Column A', 'Column B'],
      data: [
        [
          {
            file: '/path/to/file.txt',
            line: 100,
            url: 'https://lgtm.example.com/projects/g/apache/commons-io/snapshot/271554d09bb63cb546aa5151916588c320533395/files/path/to/file.txt#L100',
            value: 'Alert 1',
          },
          { value: 'Value B' },
        ],
      ],
      next: 'https://lgtm.example.com/api/v1.0/queryjobs/results/1234567?start=AXBe&limit=100',
      project: {
        id: 1234567,
        name: 'Apache Commons IO',
        url: 'https://lgtm.example.com/projects/g/apache/commons-io',
        'url-identifier': 'g/apache/commons-io',
      },
    },
  ],
})

export type QueryjobProjectResultsSchema = Schema.Schema.Type<typeof QueryjobProjectResultsSchema>

export const QueryjobResultsOverviewEntrySchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message. Only applies if `status` is `error`.' }),
  ),
  external: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of results that refer to elements outside the source tree (e.g., libraries). Only applies if `status` is `success`.',
      jsonSchemaExamples: [10],
    }),
  ),
  internal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of results that refer to elements within the source tree. Only applies if `status` is `success`.',
      jsonSchemaExamples: [1],
    }),
  ),
  project: Schema.optionalKey(ProjectSchema),
  status: Schema.optionalKey(
    Schema.Literals(['success', 'error']).annotate({
      description: 'Describes whether the query was sucessfully executed against the project.',
      jsonSchemaExamples: ['success'],
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of results returned by the query. This is broken down further into `internal` and `external` results. Only applies if `status` is `success`.\n',
      jsonSchemaExamples: [11],
    }),
  ),
})

export type QueryjobResultsOverviewEntrySchema = Schema.Schema.Type<
  typeof QueryjobResultsOverviewEntrySchema
>

export const QueryjobResultsOverviewSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(QueryjobResultsOverviewEntrySchema)),
  next: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      data: [
        {
          project: {
            id: 1234567,
            name: 'Apache Commons IO',
            url: 'https://lgtm.example.com/projects/g/apache/commons-io',
            'url-identifier': 'g/apache/commons-io',
          },
          results: 10,
          status: 'success',
        },
        {
          error: 'Generic Error',
          project: {
            id: 42530,
            name: 'Apache Maven',
            url: 'https://lgtm.example.com/projects/g/apache/maven',
            'url-identifier': 'g/apache/maven',
          },
          status: 'error',
        },
      ],
      next: 'https://lgtm.example.com/api/v1.0/queryjobs/2123/results?start=AXBe',
    },
  ],
})

export type QueryjobResultsOverviewSchema = Schema.Schema.Type<typeof QueryjobResultsOverviewSchema>

export const VersionSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version number of the API.',
      jsonSchemaExamples: ['1.0'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ apiVersion: '1.0' }] })

export type VersionSchema = Schema.Schema.Type<typeof VersionSchema>
