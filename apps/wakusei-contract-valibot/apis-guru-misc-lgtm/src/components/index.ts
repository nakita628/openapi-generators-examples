import * as v from 'valibot'

export const LanguageStatsSchema = v.pipe(
  v.partial(
    v.object({
      alerts: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of alerts for this language.'),
        v.metadata({ examples: [628] }),
      ),
      'analysis-date': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the commit was analyzed.'),
      ),
      'commit-date': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time of the commit.'),
      ),
      'commit-id': v.pipe(
        v.string(),
        v.description(
          'The latest successfully analyzed commit for the language. All statistics refer to this commit.',
        ),
        v.metadata({ examples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'] }),
      ),
      language: v.pipe(
        v.string(),
        v.description('The short name for the language.'),
        v.metadata({ examples: ['javascript'] }),
      ),
      lines: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of lines of code for this language.'),
        v.metadata({ examples: [133298] }),
      ),
      status: v.pipe(
        v.picklist(['success', 'failure', 'pending']),
        v.description('The status of the analysis of this language.'),
        v.metadata({ examples: ['success'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type LanguageStatsSchema = v.InferOutput<typeof LanguageStatsSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The numeric identifier of the project.'),
        v.metadata({ examples: [1234567] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The display name of the project.'),
        v.metadata({ examples: ['Apache Commons IO'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The full URL of the project on LGTM.'),
        v.metadata({ examples: ['https://lgtm.example.com/projects/g/apache/commons-io'] }),
      ),
      'url-identifier': v.pipe(
        v.string(),
        v.description('The URL identifier of the project.'),
        v.metadata({ examples: ['g/apache/commons-io'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        id: 1234567,
        name: 'Apache Commons IO',
        url: 'https://lgtm.example.com/projects/g/apache/commons-io',
        'url-identifier': 'g/apache/commons-io',
      },
    ],
  }),
)

export type ProjectSchema = v.InferOutput<typeof ProjectSchema>

export const AnalysisSchema = v.pipe(
  v.partial(
    v.object({
      'commit-id': v.pipe(
        v.string(),
        v.description(
          'The commit identifier.\nThe commit identifier is included only if the same commit was successfully analyzed for all languages. A detailed breakdown of which commit was analyzed for each language is provided in the `languages` property.\n',
        ),
        v.metadata({ examples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The analysis identifier.'),
        v.metadata({ examples: ['2e65208b2f1872634132566a1a0ce6392407297c'] }),
      ),
      languages: v.pipe(v.array(LanguageStatsSchema), v.description('Per-language information.')),
      'log-url': v.pipe(
        v.string(),
        v.description('A page on LGTM to view the logs for this analysis.'),
        v.metadata({
          examples: [
            'https://lgtm.example.com/projects/g/yarnpkg/yarn/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
          ],
        }),
      ),
      project: ProjectSchema,
      'results-url': v.pipe(
        v.string(),
        v.description('A page on LGTM to view the results of this analysis.'),
        v.metadata({
          examples: [
            'https://lgtm.example.com/projects/g/yarnpkg/yarn/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
          ],
        }),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type AnalysisSchema = v.InferOutput<typeof AnalysisSchema>

export const QueryPropertiesSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The `@id` of the query.'),
      v.metadata({ examples: ['js/incomplete-sanitization'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The `@name` of the query.'),
      v.metadata({ examples: ['Incomplete string escaping or encoding'] }),
    ),
    severity: v.pipe(
      v.string(),
      v.description('The severity of the query.'),
      v.metadata({ examples: ['warning'] }),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('The `@tags` associated with the query.'),
      v.metadata({ examples: [['correctness', 'security', 'external/cwe/cwe-116']] }),
    ),
  }),
)

export type QueryPropertiesSchema = v.InferOutput<typeof QueryPropertiesSchema>

export const QuerySchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The numeric identifier of the query.'),
      v.metadata({ examples: [10000] }),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'The [language code](https://lgtm.com/help/lgtm/analysis-faqs#which-languages-are-supported) of the query.',
      ),
      v.metadata({ examples: ['javascript'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The `@name` of the query.'),
      v.metadata({ examples: ['Incomplete string escaping or encoding'], deprecated: true }),
    ),
    pack: v.pipe(
      v.string(),
      v.description('The name of the query pack that contains the query.'),
      v.metadata({ examples: ['com.lgtm/javascript-queries'] }),
    ),
    properties: QueryPropertiesSchema,
    url: v.pipe(
      v.string(),
      v.description('A page on LGTM to view the details of the query.'),
      v.metadata({ examples: ['https://lgtm.example.com/rules/1000774/'] }),
    ),
  }),
)

export type QuerySchema = v.InferOutput<typeof QuerySchema>

export const CodereviewAlertsSchema = v.partial(
  v.object({
    fixed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of alerts fixed by the patch for this query.'),
      v.metadata({ examples: [1] }),
    ),
    new: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of alerts introduced by the patch for this query.'),
      v.metadata({ examples: [0] }),
    ),
    query: QuerySchema,
  }),
)

export type CodereviewAlertsSchema = v.InferOutput<typeof CodereviewAlertsSchema>

export const CodereviewLanguagesSchema = v.partial(
  v.object({
    alerts: v.pipe(
      v.array(CodereviewAlertsSchema),
      v.description('The list of added and fixed alerts per query for this language.'),
    ),
    fixed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of alerts fixed by the patch for this language.'),
      v.metadata({ examples: [1] }),
    ),
    language: v.pipe(
      v.string(),
      v.description('The language analyzed.'),
      v.metadata({ examples: ['javascript'] }),
    ),
    new: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of alerts introduced by the patch for this language.'),
      v.metadata({ examples: [0] }),
    ),
    status: v.pipe(
      v.picklist(['pending', 'failure', 'success']),
      v.description('The status for analysis of this language.'),
      v.metadata({ examples: ['success'] }),
    ),
    'status-message': v.pipe(
      v.string(),
      v.description(
        'The current state of analysis of this langauge. When available, a summary of analysis results.',
      ),
      v.metadata({ examples: ['1 fixed alert'] }),
    ),
  }),
)

export type CodereviewLanguagesSchema = v.InferOutput<typeof CodereviewLanguagesSchema>

export const CodeReviewSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The identifier for the review.'),
        v.metadata({ examples: ['b45e291e7033460949ec986153c5416d22157d3e'] }),
      ),
      languages: v.pipe(
        v.array(CodereviewLanguagesSchema),
        v.description('Detailed information for each language analyzed.'),
      ),
      'results-url': v.pipe(
        v.string(),
        v.description('A page on LGTM to view the status and results of this code review.'),
        v.metadata({
          examples: [
            'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
          ],
        }),
      ),
      status: v.pipe(
        v.picklist(['pending', 'failure', 'success']),
        v.description('The status of the code review.'),
        v.metadata({ examples: ['success'] }),
      ),
      'status-message': v.pipe(
        v.string(),
        v.description('A summary of the current status of the code review.'),
        v.metadata({ examples: ['Analysis succeeded'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        id: 'b45e291e7033460949ec986153c5416d22157d3e',
        languages: [
          {
            alerts: [
              { fixed: 1, new: 0, query: { name: 'Incomplete string escaping or encoding' } },
            ],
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
  }),
)

export type CodeReviewSchema = v.InferOutput<typeof CodeReviewSchema>

type HealthType = {
  description?: string | undefined
  details?: { [key: string]: HealthType } | undefined
  status?: 'UNKNOWN' | 'UP' | 'DOWN' | undefined
}

export const HealthSchema: v.GenericSchema<HealthType> = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('A description of the status of the service.')),
      details: v.pipe(
        v.record(
          v.string(),
          v.lazy(() => HealthSchema),
        ),
        v.description(
          'Details of the health of the service. This contains information about the status of the components on which the service depends.',
        ),
      ),
      status: v.pipe(
        v.picklist(['UNKNOWN', 'UP', 'DOWN']),
        v.description('The status of the service.'),
        v.metadata({ examples: ['UP'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ description: 'description', details: {}, status: 'UP' }] }),
)

export type HealthSchema = v.InferOutput<typeof HealthSchema>

export const MeasurementSchema = v.pipe(
  v.partial(
    v.object({
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when this metric was computed.'),
      ),
      value: v.pipe(
        v.number(),
        v.description('The value of this metric at the timestamp reported.'),
      ),
    }),
  ),
  v.metadata({
    examples: [{ timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 }],
  }),
)

export type MeasurementSchema = v.InferOutput<typeof MeasurementSchema>

export const MetricSchema = v.pipe(
  v.partial(
    v.object({
      measurements: v.pipe(
        v.array(MeasurementSchema),
        v.description('A time series of values taken by the metric at different timestamps.'),
      ),
      'metric-id': v.pipe(
        v.string(),
        v.description('The identifier by which this metric is referenced in the API.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        measurements: [
          { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
          { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
        ],
        'metric-id': 'metric-id',
      },
    ],
  }),
)

export type MetricSchema = v.InferOutput<typeof MetricSchema>

export const MetricNameSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('The name by which the metric is listed in the user interface.'),
      ),
      'metric-id': v.pipe(
        v.string(),
        v.description('The identifier by which this metric is referenced in the API.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ description: 'description', 'metric-id': 'metric-id' }] }),
)

export type MetricNameSchema = v.InferOutput<typeof MetricNameSchema>

export const MetricsListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(MetricNameSchema),
        v.description('The list of names and identifiers by which the metrics are referenced.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        data: [
          { description: 'description', 'metric-id': 'metric-id' },
          { description: 'description', 'metric-id': 'metric-id' },
        ],
      },
    ],
  }),
)

export type MetricsListSchema = v.InferOutput<typeof MetricsListSchema>

export const QueryjobStatsSchema = v.pipe(
  v.partial(
    v.object({
      failed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of projects for which the query failed.'),
        v.metadata({ examples: [1] }),
      ),
      pending: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of projects scheduled for execution but pending. For very large jobs, not all projects are scheduled at the same time. Therefore, this number might increase as more projects are scheduled. This means that `successful + failed + pending` might be smaller than the total number of project that will be analyzed.\n',
        ),
        v.metadata({ examples: [1] }),
      ),
      'success-with-result': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of projects for which the query returned results.'),
        v.metadata({ examples: [3] }),
      ),
      'success-without-result': v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of projects for which the query was successful but returned no results.',
        ),
        v.metadata({ examples: [5] }),
      ),
      successful: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of projects for which the query completed succesfully. These are broken down further between the ones that have results (`success-with-result`) and the ones that do not (`success-without-result`): `successful = success-with-result + success-without-result`.\n',
        ),
        v.metadata({ examples: [8] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        failed: 1,
        pending: 1,
        'success-with-result': 3,
        'success-without-result': 5,
        successful: 8,
      },
    ],
  }),
)

export type QueryjobStatsSchema = v.InferOutput<typeof QueryjobStatsSchema>

export const QueryjobSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The identifier for the QueryJob.'),
        v.metadata({ examples: ['b45e291e7033460949ec986153c5416d22157d3e'] }),
      ),
      'result-url': v.pipe(
        v.string(),
        v.description('URL to view the result of the query job.'),
        v.metadata({
          examples: ['https://lgtm.com/api/v1.0/query/b45e291e7033460949ec986153c5416d22157d3e'],
        }),
      ),
      stats: QueryjobStatsSchema,
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type QueryjobSchema = v.InferOutput<typeof QueryjobSchema>

export const UploadSessionSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The identifier of the upload session'),
        v.metadata({
          examples: ['0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d'],
        }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL for uploading file content.'),
        v.metadata({
          examples: [
            'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
          ],
        }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        id: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
        url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
      },
    ],
  }),
)

export type UploadSessionSchema = v.InferOutput<typeof UploadSessionSchema>

export const OperationSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The identifier for the operation.'),
        v.metadata({ examples: [7654321] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['pending', 'done']),
        v.description('Status of the operation.'),
        v.metadata({ examples: ['pending'] }),
      ),
    ),
    'task-result': v.optional(v.union([AnalysisSchema, CodeReviewSchema, QueryjobSchema])),
    'task-result-url': v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL for the result of the task. For some operations, included only on completion.',
        ),
        v.metadata({
          examples: [
            'https://lgtm.example.com/api/v1.0/codereviews/b45e291e7033460949ec986153c5416d22157d3e',
          ],
        }),
      ),
    ),
    'task-type': v.picklist(['analysis', 'codereview', 'queryjob']),
    uploads: v.optional(v.record(v.string(), UploadSessionSchema)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type OperationSchema = v.InferOutput<typeof OperationSchema>

export const ProjectLanguageStatsSchema = v.intersect([
  LanguageStatsSchema,
  v.partial(
    v.object({
      grade: v.pipe(
        v.picklist(['A+', 'A', 'B', 'C', 'D', 'E']),
        v.description('The grade of the code for this language.'),
        v.metadata({ examples: ['A+'] }),
      ),
    }),
  ),
])

export type ProjectLanguageStatsSchema = v.InferOutput<typeof ProjectLanguageStatsSchema>

export const ProjectDetailsSchema = v.intersect([
  ProjectSchema,
  v.partial(
    v.object({
      languages: v.pipe(
        v.array(ProjectLanguageStatsSchema),
        v.description('Per-language information.'),
      ),
    }),
  ),
])

export type ProjectDetailsSchema = v.InferOutput<typeof ProjectDetailsSchema>

export const ProjectListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(ProjectSchema), v.description('A single page of projects.')),
      nextPageUrl: v.pipe(
        v.string(),
        v.description(
          'The URL to retrieve the next page of projects. Omitted if there is no next page.',
        ),
        v.metadata({
          examples: [
            'https://lgtm.example.com/api/v1.0/projects?start=AVAIySnWtmGBpZjIb27kbrqB2uK2HIU0Zk9Sfh19ya8nxzA4GE5bv9LxVPSjQCwHKThqAADNvp17WuWBuBe8901G-ryeA2tLD6JZh8lue2IM0EuqsqB9Wk5BAM6T0lEnXA',
          ],
        }),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type ProjectListSchema = v.InferOutput<typeof ProjectListSchema>

export const QueryResultEntrySchema = v.partial(
  v.object({
    file: v.string(),
    line: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.pipe(v.string(), v.url()),
    value: v.string(),
  }),
)

export type QueryResultEntrySchema = v.InferOutput<typeof QueryResultEntrySchema>

export const QueryjobProjectResultsSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(v.array(v.string()), v.description('Columns returned by the query.')),
      data: v.pipe(
        v.array(v.array(QueryResultEntrySchema)),
        v.description('Results of the query divided by row.'),
      ),
      next: v.pipe(
        v.string(),
        v.description('URL for retrieving the next part of the results (if applicable).'),
      ),
      project: ProjectSchema,
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type QueryjobProjectResultsSchema = v.InferOutput<typeof QueryjobProjectResultsSchema>

export const QueryjobResultsOverviewEntrySchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('Error message. Only applies if `status` is `error`.')),
    external: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of results that refer to elements outside the source tree (e.g., libraries). Only applies if `status` is `success`.',
      ),
      v.metadata({ examples: [10] }),
    ),
    internal: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of results that refer to elements within the source tree. Only applies if `status` is `success`.',
      ),
      v.metadata({ examples: [1] }),
    ),
    project: ProjectSchema,
    status: v.pipe(
      v.picklist(['success', 'error']),
      v.description('Describes whether the query was sucessfully executed against the project.'),
      v.metadata({ examples: ['success'] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of results returned by the query. This is broken down further into `internal` and `external` results. Only applies if `status` is `success`.\n',
      ),
      v.metadata({ examples: [11] }),
    ),
  }),
)

export type QueryjobResultsOverviewEntrySchema = v.InferOutput<
  typeof QueryjobResultsOverviewEntrySchema
>

export const QueryjobResultsOverviewSchema = v.pipe(
  v.partial(v.object({ data: v.array(QueryjobResultsOverviewEntrySchema), next: v.string() })),
  v.metadata({
    examples: [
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
  }),
)

export type QueryjobResultsOverviewSchema = v.InferOutput<typeof QueryjobResultsOverviewSchema>

export const VersionSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('The version number of the API.'),
        v.metadata({ examples: ['1.0'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ apiVersion: '1.0' }] }),
)

export type VersionSchema = v.InferOutput<typeof VersionSchema>
