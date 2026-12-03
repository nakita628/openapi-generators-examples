import * as z from 'zod'

export const LanguageStatsSchema = z
  .object({
    alerts: z
      .int32()
      .meta({ description: 'The number of alerts for this language.', examples: [628] })
      .exactOptional(),
    'analysis-date': z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the commit was analyzed.' })
      .exactOptional(),
    'commit-date': z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time of the commit.' })
      .exactOptional(),
    'commit-id': z
      .string()
      .meta({
        description:
          'The latest successfully analyzed commit for the language. All statistics refer to this commit.',
        examples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'],
      })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'The short name for the language.', examples: ['javascript'] })
      .exactOptional(),
    lines: z
      .int32()
      .meta({ description: 'The number of lines of code for this language.', examples: [133298] })
      .exactOptional(),
    status: z
      .enum(['success', 'failure', 'pending'])
      .meta({ description: 'The status of the analysis of this language.', examples: ['success'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type LanguageStatsSchema = z.infer<typeof LanguageStatsSchema>

export const ProjectSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The numeric identifier of the project.', examples: [1234567] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The display name of the project.', examples: ['Apache Commons IO'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The full URL of the project on LGTM.',
        examples: ['https://lgtm.example.com/projects/g/apache/commons-io'],
      })
      .exactOptional(),
    'url-identifier': z
      .string()
      .meta({
        description: 'The URL identifier of the project.',
        examples: ['g/apache/commons-io'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        id: 1234567,
        name: 'Apache Commons IO',
        url: 'https://lgtm.example.com/projects/g/apache/commons-io',
        'url-identifier': 'g/apache/commons-io',
      },
    ],
  })

export type ProjectSchema = z.infer<typeof ProjectSchema>

export const AnalysisSchema = z
  .object({
    'commit-id': z
      .string()
      .meta({
        description:
          'The commit identifier.\nThe commit identifier is included only if the same commit was successfully analyzed for all languages. A detailed breakdown of which commit was analyzed for each language is provided in the `languages` property.\n',
        examples: ['04d7a2300feec9bbcc48185e370e3b5d3ae4da9d'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The analysis identifier.',
        examples: ['2e65208b2f1872634132566a1a0ce6392407297c'],
      })
      .exactOptional(),
    languages: z
      .array(LanguageStatsSchema)
      .meta({ description: 'Per-language information.' })
      .exactOptional(),
    'log-url': z
      .string()
      .meta({
        description: 'A page on LGTM to view the logs for this analysis.',
        examples: [
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/logs/analysis/2e65208b2f1872634132566a1a0ce6392407297c',
        ],
      })
      .exactOptional(),
    project: ProjectSchema.exactOptional(),
    'results-url': z
      .string()
      .meta({
        description: 'A page on LGTM to view the results of this analysis.',
        examples: [
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/analysis/2e65208b2f1872634132566a1a0ce6392407297c/files',
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type AnalysisSchema = z.infer<typeof AnalysisSchema>

export const QueryPropertiesSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The `@id` of the query.', examples: ['js/incomplete-sanitization'] })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'The `@name` of the query.',
      examples: ['Incomplete string escaping or encoding'],
    })
    .exactOptional(),
  severity: z
    .string()
    .meta({ description: 'The severity of the query.', examples: ['warning'] })
    .exactOptional(),
  tags: z
    .array(z.string())
    .meta({
      description: 'The `@tags` associated with the query.',
      examples: [['correctness', 'security', 'external/cwe/cwe-116']],
    })
    .exactOptional(),
})

export type QueryPropertiesSchema = z.infer<typeof QueryPropertiesSchema>

export const QuerySchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The numeric identifier of the query.', examples: [10000] })
    .exactOptional(),
  language: z
    .string()
    .meta({
      description:
        'The [language code](https://lgtm.com/help/lgtm/analysis-faqs#which-languages-are-supported) of the query.',
      examples: ['javascript'],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'The `@name` of the query.',
      examples: ['Incomplete string escaping or encoding'],
      deprecated: true,
    })
    .exactOptional(),
  pack: z
    .string()
    .meta({
      description: 'The name of the query pack that contains the query.',
      examples: ['com.lgtm/javascript-queries'],
    })
    .exactOptional(),
  properties: QueryPropertiesSchema.exactOptional(),
  url: z
    .string()
    .meta({
      description: 'A page on LGTM to view the details of the query.',
      examples: ['https://lgtm.example.com/rules/1000774/'],
    })
    .exactOptional(),
})

export type QuerySchema = z.infer<typeof QuerySchema>

export const CodereviewAlertsSchema = z.object({
  fixed: z
    .int32()
    .meta({ description: 'The number of alerts fixed by the patch for this query.', examples: [1] })
    .exactOptional(),
  new: z
    .int32()
    .meta({
      description: 'The number of alerts introduced by the patch for this query.',
      examples: [0],
    })
    .exactOptional(),
  query: QuerySchema.exactOptional(),
})

export type CodereviewAlertsSchema = z.infer<typeof CodereviewAlertsSchema>

export const CodereviewLanguagesSchema = z.object({
  alerts: z
    .array(CodereviewAlertsSchema)
    .meta({ description: 'The list of added and fixed alerts per query for this language.' })
    .exactOptional(),
  fixed: z
    .int32()
    .meta({
      description: 'The total number of alerts fixed by the patch for this language.',
      examples: [1],
    })
    .exactOptional(),
  language: z
    .string()
    .meta({ description: 'The language analyzed.', examples: ['javascript'] })
    .exactOptional(),
  new: z
    .int32()
    .meta({
      description: 'The total number of alerts introduced by the patch for this language.',
      examples: [0],
    })
    .exactOptional(),
  status: z
    .enum(['pending', 'failure', 'success'])
    .meta({ description: 'The status for analysis of this language.', examples: ['success'] })
    .exactOptional(),
  'status-message': z
    .string()
    .meta({
      description:
        'The current state of analysis of this langauge. When available, a summary of analysis results.',
      examples: ['1 fixed alert'],
    })
    .exactOptional(),
})

export type CodereviewLanguagesSchema = z.infer<typeof CodereviewLanguagesSchema>

export const CodeReviewSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The identifier for the review.',
        examples: ['b45e291e7033460949ec986153c5416d22157d3e'],
      })
      .exactOptional(),
    languages: z
      .array(CodereviewLanguagesSchema)
      .meta({ description: 'Detailed information for each language analyzed.' })
      .exactOptional(),
    'results-url': z
      .string()
      .meta({
        description: 'A page on LGTM to view the status and results of this code review.',
        examples: [
          'https://lgtm.example.com/projects/g/yarnpkg/yarn/rev/pr-b45e291e7033460949ec986153c5416d22157d3e',
        ],
      })
      .exactOptional(),
    status: z
      .enum(['pending', 'failure', 'success'])
      .meta({ description: 'The status of the code review.', examples: ['success'] })
      .exactOptional(),
    'status-message': z
      .string()
      .meta({
        description: 'A summary of the current status of the code review.',
        examples: ['Analysis succeeded'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CodeReviewSchema = z.infer<typeof CodeReviewSchema>

type HealthType = {
  description?: string
  details?: { [key: string]: HealthType }
  status?: 'UNKNOWN' | 'UP' | 'DOWN'
}

export const HealthSchema: z.ZodType<HealthType> = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of the status of the service.' })
      .exactOptional(),
    details: z
      .record(
        z.string(),
        z.lazy(() => HealthSchema),
      )
      .meta({
        description:
          'Details of the health of the service. This contains information about the status of the components on which the service depends.',
      })
      .exactOptional(),
    status: z
      .enum(['UNKNOWN', 'UP', 'DOWN'])
      .meta({ description: 'The status of the service.', examples: ['UP'] })
      .exactOptional(),
  })
  .meta({ examples: [{ description: 'description', details: {}, status: 'UP' }] })

export type HealthSchema = z.infer<typeof HealthSchema>

export const MeasurementSchema = z
  .object({
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when this metric was computed.' })
      .exactOptional(),
    value: z
      .number()
      .meta({ description: 'The value of this metric at the timestamp reported.' })
      .exactOptional(),
  })
  .meta({ examples: [{ timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 }] })

export type MeasurementSchema = z.infer<typeof MeasurementSchema>

export const MetricSchema = z
  .object({
    measurements: z
      .array(MeasurementSchema)
      .meta({ description: 'A time series of values taken by the metric at different timestamps.' })
      .exactOptional(),
    'metric-id': z
      .string()
      .meta({ description: 'The identifier by which this metric is referenced in the API.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        measurements: [
          { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
          { timestamp: '2000-01-23T04:56:07.000+00:00', value: 0.8008281904610115 },
        ],
        'metric-id': 'metric-id',
      },
    ],
  })

export type MetricSchema = z.infer<typeof MetricSchema>

export const MetricNameSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The name by which the metric is listed in the user interface.' })
      .exactOptional(),
    'metric-id': z
      .string()
      .meta({ description: 'The identifier by which this metric is referenced in the API.' })
      .exactOptional(),
  })
  .meta({ examples: [{ description: 'description', 'metric-id': 'metric-id' }] })

export type MetricNameSchema = z.infer<typeof MetricNameSchema>

export const MetricsListSchema = z
  .object({
    data: z
      .array(MetricNameSchema)
      .meta({
        description: 'The list of names and identifiers by which the metrics are referenced.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        data: [
          { description: 'description', 'metric-id': 'metric-id' },
          { description: 'description', 'metric-id': 'metric-id' },
        ],
      },
    ],
  })

export type MetricsListSchema = z.infer<typeof MetricsListSchema>

export const QueryjobStatsSchema = z
  .object({
    failed: z
      .int32()
      .meta({ description: 'The number of projects for which the query failed.', examples: [1] })
      .exactOptional(),
    pending: z
      .int32()
      .meta({
        description:
          'The number of projects scheduled for execution but pending. For very large jobs, not all projects are scheduled at the same time. Therefore, this number might increase as more projects are scheduled. This means that `successful + failed + pending` might be smaller than the total number of project that will be analyzed.\n',
        examples: [1],
      })
      .exactOptional(),
    'success-with-result': z
      .int32()
      .meta({
        description: 'The number of projects for which the query returned results.',
        examples: [3],
      })
      .exactOptional(),
    'success-without-result': z
      .int32()
      .meta({
        description:
          'The number of projects for which the query was successful but returned no results.',
        examples: [5],
      })
      .exactOptional(),
    successful: z
      .int32()
      .meta({
        description:
          'The number of projects for which the query completed succesfully. These are broken down further between the ones that have results (`success-with-result`) and the ones that do not (`success-without-result`): `successful = success-with-result + success-without-result`.\n',
        examples: [8],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        failed: 1,
        pending: 1,
        'success-with-result': 3,
        'success-without-result': 5,
        successful: 8,
      },
    ],
  })

export type QueryjobStatsSchema = z.infer<typeof QueryjobStatsSchema>

export const QueryjobSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The identifier for the QueryJob.',
        examples: ['b45e291e7033460949ec986153c5416d22157d3e'],
      })
      .exactOptional(),
    'result-url': z
      .string()
      .meta({
        description: 'URL to view the result of the query job.',
        examples: ['https://lgtm.com/api/v1.0/query/b45e291e7033460949ec986153c5416d22157d3e'],
      })
      .exactOptional(),
    stats: QueryjobStatsSchema.exactOptional(),
  })
  .meta({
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
  })

export type QueryjobSchema = z.infer<typeof QueryjobSchema>

export const UploadSessionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The identifier of the upload session',
        examples: ['0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d'],
      })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'The URL for uploading file content.',
        examples: [
          'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
        ],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        id: '0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
        url: 'https://lgtm.example.com/api/v1.0/snapshots/uploads/0bc9f13977e364395e8527515da9cbfa0e741cb035fe571197e82e0dd549416d',
      },
    ],
  })

export type UploadSessionSchema = z.infer<typeof UploadSessionSchema>

export const OperationSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The identifier for the operation.', examples: [7654321] })
      .exactOptional(),
    status: z
      .enum(['pending', 'done'])
      .meta({ description: 'Status of the operation.', examples: ['pending'] })
      .exactOptional(),
    'task-result': z.xor([AnalysisSchema, CodeReviewSchema, QueryjobSchema]).exactOptional(),
    'task-result-url': z
      .string()
      .meta({
        description:
          'The URL for the result of the task. For some operations, included only on completion.',
        examples: [
          'https://lgtm.example.com/api/v1.0/codereviews/b45e291e7033460949ec986153c5416d22157d3e',
        ],
      })
      .exactOptional(),
    'task-type': z.enum(['analysis', 'codereview', 'queryjob']),
    uploads: z.record(z.string(), UploadSessionSchema).exactOptional(),
  })
  .meta({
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
  })

export type OperationSchema = z.infer<typeof OperationSchema>

export const ProjectLanguageStatsSchema = z.intersection(
  LanguageStatsSchema,
  z.object({
    grade: z
      .enum(['A+', 'A', 'B', 'C', 'D', 'E'])
      .meta({ description: 'The grade of the code for this language.', examples: ['A+'] })
      .exactOptional(),
  }),
)

export type ProjectLanguageStatsSchema = z.infer<typeof ProjectLanguageStatsSchema>

export const ProjectDetailsSchema = z.intersection(
  ProjectSchema,
  z.object({
    languages: z
      .array(ProjectLanguageStatsSchema)
      .meta({ description: 'Per-language information.' })
      .exactOptional(),
  }),
)

export type ProjectDetailsSchema = z.infer<typeof ProjectDetailsSchema>

export const ProjectListSchema = z
  .object({
    data: z
      .array(ProjectSchema)
      .meta({ description: 'A single page of projects.' })
      .exactOptional(),
    nextPageUrl: z
      .string()
      .meta({
        description:
          'The URL to retrieve the next page of projects. Omitted if there is no next page.',
        examples: [
          'https://lgtm.example.com/api/v1.0/projects?start=AVAIySnWtmGBpZjIb27kbrqB2uK2HIU0Zk9Sfh19ya8nxzA4GE5bv9LxVPSjQCwHKThqAADNvp17WuWBuBe8901G-ryeA2tLD6JZh8lue2IM0EuqsqB9Wk5BAM6T0lEnXA',
        ],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type ProjectListSchema = z.infer<typeof ProjectListSchema>

export const QueryResultEntrySchema = z.object({
  file: z.string().exactOptional(),
  line: z.int32().exactOptional(),
  url: z.url().exactOptional(),
  value: z.string().exactOptional(),
})

export type QueryResultEntrySchema = z.infer<typeof QueryResultEntrySchema>

export const QueryjobProjectResultsSchema = z
  .object({
    columns: z
      .array(z.string())
      .meta({ description: 'Columns returned by the query.' })
      .exactOptional(),
    data: z
      .array(z.array(QueryResultEntrySchema))
      .meta({ description: 'Results of the query divided by row.' })
      .exactOptional(),
    next: z
      .string()
      .meta({ description: 'URL for retrieving the next part of the results (if applicable).' })
      .exactOptional(),
    project: ProjectSchema.exactOptional(),
  })
  .meta({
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
  })

export type QueryjobProjectResultsSchema = z.infer<typeof QueryjobProjectResultsSchema>

export const QueryjobResultsOverviewEntrySchema = z.object({
  error: z
    .string()
    .meta({ description: 'Error message. Only applies if `status` is `error`.' })
    .exactOptional(),
  external: z
    .int32()
    .meta({
      description:
        'Number of results that refer to elements outside the source tree (e.g., libraries). Only applies if `status` is `success`.',
      examples: [10],
    })
    .exactOptional(),
  internal: z
    .int32()
    .meta({
      description:
        'Number of results that refer to elements within the source tree. Only applies if `status` is `success`.',
      examples: [1],
    })
    .exactOptional(),
  project: ProjectSchema.exactOptional(),
  status: z
    .enum(['success', 'error'])
    .meta({
      description: 'Describes whether the query was sucessfully executed against the project.',
      examples: ['success'],
    })
    .exactOptional(),
  total: z
    .int32()
    .meta({
      description:
        'Number of results returned by the query. This is broken down further into `internal` and `external` results. Only applies if `status` is `success`.\n',
      examples: [11],
    })
    .exactOptional(),
})

export type QueryjobResultsOverviewEntrySchema = z.infer<typeof QueryjobResultsOverviewEntrySchema>

export const QueryjobResultsOverviewSchema = z
  .object({
    data: z.array(QueryjobResultsOverviewEntrySchema).exactOptional(),
    next: z.string().exactOptional(),
  })
  .meta({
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
  })

export type QueryjobResultsOverviewSchema = z.infer<typeof QueryjobResultsOverviewSchema>

export const VersionSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'The version number of the API.', examples: ['1.0'] })
      .exactOptional(),
  })
  .meta({ examples: [{ apiVersion: '1.0' }] })

export type VersionSchema = z.infer<typeof VersionSchema>
