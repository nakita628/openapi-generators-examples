import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  APIKeySchema,
  ActivitySchema,
  AssetSchema,
  AssigneeSchema,
  BasicAuthSchema,
  ChangedBySchema,
  ChangedSchema,
  ConnectedTargetSchema,
  CookiesSchema,
  DefinitionSchema,
  DescSchema,
  EnabledSchema,
  EnvironmentSchema,
  EventSchema,
  FindingCVSSScoreSchema,
  FindingCVSSVectorSchema,
  FindingInsertionPointSchema,
  FindingSchema,
  FindingSeveritySchema,
  FindingStateSchema,
  FormLoginCheckPatternSchema,
  FormLoginSchema,
  FormLoginUrlSchema,
  HasBasicAuthSchema,
  HasFormLoginSchema,
  HeadersSchema,
  HostSchema,
  IdSchema,
  IncludeSchema,
  IntegrationsSchema,
  JiraAllowJiraSchema,
  JiraAutoSyncSchema,
  JiraFindingSchema,
  JiraIssueIdSchema,
  JiraIssueTypeIdSchema,
  JiraPriorityMappingSchema,
  JiraProjectIdSchema,
  JiraScopeSchema,
  JiraSelectiveSyncSchema,
  JiraStatusMappingSchema,
  KeySchema,
  MethodSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  RecurrenceSchema,
  ReportTypeSchema,
  ReporterSchema,
  RequestsSchema,
  ScanDateTimeSchema,
  ScanProfileSchema,
  ScanSchema,
  ScanStatusSchema,
  ScheduledSchema,
  SiteHostSchema,
  SiteSchema,
  SiteUrlSchema,
  SlackSchema,
  StackSchema,
  TargetIdsSchema,
  TargetSchema,
  TargetSimpleSchema,
  TargetTypeSchema,
  TokenSchema,
  VerificationDateSchema,
  VerificationLastErrorSchema,
  VerificationMethodSchema,
  VerificationTokenSchema,
  VerificationTypeSchema,
  VerifiedSchema,
  WebhookApiVersionSchema,
  WebhookCheckCertSchema,
  WebhookSchema,
  WebhookURLSchema,
  WhitelistSchema,
} from '../components'

export const getTargets = os
  .route({
    method: 'GET',
    path: '/targets/',
    tags: ['Targets'],
    summary: 'List targets',
    successDescription: 'List of targets',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        pagination_count: PaginationCountSchema,
        results: v.pipe(v.array(TargetSchema), v.description('Target objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargets = os
  .route({
    method: 'POST',
    path: '/targets/',
    tags: ['Targets'],
    summary: 'Create target',
    successStatus: 201,
    successDescription: 'Target object',
  })
  .input(TargetSchema)
  .output(TargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsActivate = os
  .route({
    method: 'POST',
    path: '/targets/activate/',
    tags: ['Archive'],
    summary: 'Activate targets',
    successDescription: 'Target id list',
  })
  .input(TargetIdsSchema)
  .output(TargetIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsAllAverageFixTime = os
  .route({
    method: 'GET',
    path: '/targets/all/average_fix_time/',
    tags: ['Statistics'],
    summary: 'Average fix time graph data (all targets)',
    successDescription: 'Average fix time plot data',
  })
  .output(
    v.partial(
      v.object({
        results: v.partial(
          v.object({
            high: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Average fix time in seconds for high severity findings'),
              v.metadata({ examples: [2] }),
            ),
            low: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Average fix time in seconds for low severity findings'),
              v.metadata({ examples: [3] }),
            ),
            medium: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Average fix time in seconds for medium severity findings'),
              v.metadata({ examples: [5] }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsAllNeedsAttentionPie = os
  .route({
    method: 'GET',
    path: '/targets/all/needs_attention_pie/',
    tags: ['Statistics'],
    summary: 'Targets with open vulnerabilities pie chart data',
    successDescription: 'Success',
  })
  .output(
    v.partial(
      v.object({
        '0': v.pipe(
          v.object({
            '0': v.pipe(
              v.optional(v.string(), 'needing attention'),
              v.description('needing attention'),
            ),
            '1': v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of targets')),
            ),
            '2': v.pipe(v.optional(v.string(), 'needs_atention'), v.description('needs_atention')),
          }),
          v.description(
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          ),
        ),
        '1': v.pipe(
          v.object({
            '0': v.pipe(
              v.optional(v.string(), 'no issues found'),
              v.description('no issues found'),
            ),
            '1': v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of targets')),
            ),
            '2': v.pipe(
              v.optional(v.string(), 'no_issues_found'),
              v.description('no_issues_found'),
            ),
          }),
          v.description(
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsAllNeedsAttentionTop = os
  .route({
    method: 'GET',
    path: '/targets/all/needs_attention_top/',
    tags: ['Statistics'],
    summary: 'Targets with open vulnerabilities',
    successDescription: 'Success',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          highs: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of high severity findings'),
            v.metadata({ examples: [3] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('Target id'),
            v.metadata({ examples: ['QJxMvgPebu0e'] }),
          ),
          lows: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of low severity findings'),
            v.metadata({ examples: [4] }),
          ),
          mediums: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of medium severity findings'),
            v.metadata({ examples: [8] }),
          ),
          name: v.pipe(v.string(), v.description('Name'), v.metadata({ examples: ['Probely'] })),
          url: v.pipe(
            v.string(),
            v.description("Target's site URL"),
            v.metadata({ examples: ['https://probely.com'] }),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsAllRiskTrend = os
  .route({
    method: 'GET',
    path: '/targets/all/risk_trend/',
    tags: ['Statistics'],
    summary: 'Risk trend graph data (all targets)',
    successDescription: 'Risk trend plot data',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          '0': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date time'),
          ),
          '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsAllScans = os
  .route({
    method: 'GET',
    path: '/targets/all/scans/',
    tags: ['Scans'],
    summary: 'List scans for all targets',
    successDescription: 'Scan list',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
      started: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
      ),
      status: v.optional(ScanStatusSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(ScanSchema), v.description('Scan objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsAllScheduledscansExpanded = os
  .route({
    method: 'GET',
    path: '/targets/all/scheduledscans/expanded/',
    tags: ['Scheduled'],
    summary: 'List scheduled scans for all targets expanding recurrence',
    successDescription: 'Next scheduled scans',
  })
  .input(
    v.object({
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        results: v.pipe(v.array(ScheduledSchema), v.description('Scheduled scan objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsAllSeverityTrend = os
  .route({
    method: 'GET',
    path: '/targets/all/severity_trend/',
    tags: ['Statistics'],
    summary: 'Severity trend graph data (all targets)',
    successDescription: 'Severity trend plot data',
  })
  .output(
    v.partial(
      v.object({
        results: v.partial(
          v.object({
            high: v.array(
              v.partial(
                v.object({
                  '0': v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date time'),
                  ),
                  '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
                }),
              ),
            ),
            low: v.array(
              v.partial(
                v.object({
                  '0': v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date time'),
                  ),
                  '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
                }),
              ),
            ),
            medium: v.array(
              v.partial(
                v.object({
                  '0': v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date time'),
                  ),
                  '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
                }),
              ),
            ),
          }),
        ),
        step: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(''),
          v.metadata({ examples: [86400] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsAllTopVulns = os
  .route({
    method: 'GET',
    path: '/targets/all/top_vulns/',
    tags: ['Statistics'],
    summary: 'Top 5 vulnerabilities (all targets).',
    successDescription: 'Top vulnerabilities plot data',
  })
  .output(
    v.array(
      v.partial(
        v.object({
          '0': v.pipe(v.string(), v.description('Vulnerability name')),
          '1': v.pipe(v.string(), v.description('Vulnerability count')),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsArchive = os
  .route({
    method: 'POST',
    path: '/targets/archive/',
    tags: ['Archive'],
    summary: 'Archive targets',
    successDescription: 'Target id list',
  })
  .input(TargetIdsSchema)
  .output(TargetIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsArchived = os
  .route({
    method: 'POST',
    path: '/targets/archived/',
    tags: ['Archive'],
    summary: 'List archived targets',
    successDescription: 'List of targets',
  })
  .input(TargetIdsSchema)
  .output(
    v.partial(
      v.object({
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        pagination_count: PaginationCountSchema,
        results: v.pipe(v.array(TargetSchema), v.description('Target objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsId = os
  .route({
    method: 'GET',
    path: '/targets/{id}/',
    tags: ['Targets'],
    summary: 'Retrieve target',
    successDescription: 'Target object',
  })
  .input(v.object({ id: IdSchema }))
  .output(TargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsId = os
  .route({
    method: 'PUT',
    path: '/targets/{id}/',
    tags: ['Targets'],
    summary: 'Update target',
    successDescription: 'Target object',
  })
  .input(
    v.object({
      id: IdSchema,
      allowed_scan_profiles: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                id: ScanProfileSchema,
                name: v.pipe(v.string(), v.description('Name of the scan profile.')),
              }),
            ),
          ),
          v.description('Valid scan profiles for the target.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      assets: v.optional(
        v.pipe(
          v.array(AssetSchema),
          v.description('Secondary domains that should be scanned'),
          v.metadata({ readOnly: true }),
        ),
      ),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      connected_target: v.optional(ConnectedTargetSchema),
      enabled: v.optional(EnabledSchema),
      environment: v.optional(EnvironmentSchema),
      labels: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
          ),
        ),
      ),
      name: v.optional(NameSchema),
      report_type: v.optional(ReportTypeSchema),
      scan_profile: v.optional(ScanProfileSchema),
      site: v.optional(SiteSchema),
      type: v.optional(TargetTypeSchema),
    }),
  )
  .output(TargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTargetsId = os
  .route({
    method: 'DELETE',
    path: '/targets/{id}/',
    tags: ['Targets'],
    summary: 'Delete target',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsId = os
  .route({
    method: 'PATCH',
    path: '/targets/{id}/',
    tags: ['Targets'],
    summary: 'Partial update target',
    successDescription: 'Target object',
  })
  .input(
    v.object({
      id: IdSchema,
      allowed_scan_profiles: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                id: ScanProfileSchema,
                name: v.pipe(v.string(), v.description('Name of the scan profile.')),
              }),
            ),
          ),
          v.description('Valid scan profiles for the target.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      assets: v.optional(
        v.pipe(
          v.array(AssetSchema),
          v.description('Secondary domains that should be scanned'),
          v.metadata({ readOnly: true }),
        ),
      ),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      connected_target: v.optional(ConnectedTargetSchema),
      enabled: v.optional(EnabledSchema),
      environment: v.optional(EnvironmentSchema),
      labels: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
          ),
        ),
      ),
      name: v.optional(NameSchema),
      report_type: v.optional(ReportTypeSchema),
      scan_profile: v.optional(ScanProfileSchema),
      site: v.optional(SiteSchema),
      type: v.optional(TargetTypeSchema),
    }),
  )
  .output(TargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdAssets = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/assets/',
    tags: ['Assets'],
    summary: "List target's assets",
    successDescription: 'Asset list',
  })
  .input(
    v.object({
      target_id: IdSchema,
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(AssetSchema), v.description('Asset objects.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdAssets = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/assets/',
    tags: ['Assets'],
    summary: 'Create new asset',
    successStatus: 201,
    successDescription: 'Asset object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      cookies: v.optional(CookiesSchema),
      desc: v.optional(DescSchema),
      headers: v.optional(HeadersSchema),
      host: v.optional(HostSchema),
      id: v.optional(IdSchema),
      include: v.optional(IncludeSchema),
      name: v.optional(NameSchema),
      stack: v.optional(StackSchema),
      verification_date: v.optional(VerificationDateSchema),
      verification_last_error: v.optional(VerificationLastErrorSchema),
      verification_method: v.optional(VerificationMethodSchema),
      verification_token: v.optional(VerificationTokenSchema),
      verified: v.optional(VerifiedSchema),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdAssetsId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/assets/{id}/',
    tags: ['Assets'],
    summary: 'Retrieve asset',
    successDescription: 'Asset object',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdAssetsId = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/assets/{id}/',
    tags: ['Assets'],
    summary: 'Update asset',
    successDescription: 'Asset object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      cookies: v.optional(CookiesSchema),
      desc: v.optional(DescSchema),
      headers: v.optional(HeadersSchema),
      host: v.optional(HostSchema),
      include: v.optional(IncludeSchema),
      name: v.optional(NameSchema),
      stack: v.optional(StackSchema),
      verification_date: v.optional(VerificationDateSchema),
      verification_last_error: v.optional(VerificationLastErrorSchema),
      verification_method: v.optional(VerificationMethodSchema),
      verification_token: v.optional(VerificationTokenSchema),
      verified: v.optional(VerifiedSchema),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTargetsTargetIdAssetsId = os
  .route({
    method: 'DELETE',
    path: '/targets/{target_id}/assets/{id}/',
    tags: ['Assets'],
    summary: 'Delete asset',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdAssetsId = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/assets/{id}/',
    tags: ['Assets'],
    summary: 'Partial update assets',
    successDescription: 'Asset object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      cookies: v.optional(CookiesSchema),
      desc: v.optional(DescSchema),
      headers: v.optional(HeadersSchema),
      host: v.optional(HostSchema),
      include: v.optional(IncludeSchema),
      name: v.optional(NameSchema),
      stack: v.optional(StackSchema),
      verification_date: v.optional(VerificationDateSchema),
      verification_last_error: v.optional(VerificationLastErrorSchema),
      verification_method: v.optional(VerificationMethodSchema),
      verification_token: v.optional(VerificationTokenSchema),
      verified: v.optional(VerifiedSchema),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdAssetsIdVerify = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/assets/{id}/verify/',
    tags: ['Assets'],
    summary: 'Verify asset ownership',
    successDescription: 'Success',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema, type: VerificationTypeSchema }))
  .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdAverageFixTime = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/average_fix_time/',
    tags: ['Statistics'],
    summary: 'Average vulnerability trend graph data',
    successDescription: 'Average fix time plot data',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(
    v.partial(
      v.object({
        results: v.partial(
          v.object({
            high: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Average fix time in seconds for high severity findings'),
              v.metadata({ examples: [2] }),
            ),
            low: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Average fix time in seconds for low severity findings'),
              v.metadata({ examples: [3] }),
            ),
            medium: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Average fix time in seconds for medium severity findings'),
              v.metadata({ examples: [5] }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdEvents = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/events/',
    tags: ['Events'],
    summary: 'List target events',
    successDescription: 'Event list',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(EventSchema), v.description('Event objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdEventsId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/events/{id}/',
    tags: ['Events'],
    summary: 'Retrieve target event',
    successDescription: 'A Probely event',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindings = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/',
    tags: ['Findings'],
    summary: 'List target findings',
    successDescription: 'Finding list',
  })
  .input(
    v.object({
      target_id: IdSchema,
      scan: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      severity: v.optional(FindingSeveritySchema),
      state: v.optional(FindingStateSchema),
      assignee: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(FindingSchema), v.description('Finding objects.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdFindingsBulkReport = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/findings/bulk/report/',
    tags: ['Findings'],
    summary: 'Finding report',
    successDescription: 'Token to retrieve report.\n',
  })
  .input(
    v.object({
      target_id: IdSchema,
      ids: v.pipe(v.array(v.string()), v.description('Array of finding ids')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdFindingsBulkRetest = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/findings/bulk/retest/',
    tags: ['Findings'],
    summary: 'Bulk retest findings',
    successDescription: 'List of assessment IDs.\n',
  })
  .input(v.object({ target_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdFindingsBulkUpdate = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/findings/bulk/update/',
    tags: ['Findings'],
    summary: 'Bulk update findings',
    successDescription: 'Success',
  })
  .input(v.object({ target_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindingsReport = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/report/',
    tags: ['Findings'],
    summary: 'Retrieve finding report PDF format',
    successDescription: 'Scan report PDF',
  })
  .input(v.object({ target_id: IdSchema, token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindingsId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/{id}/',
    tags: ['Findings'],
    summary: 'Retrieve finding',
    successDescription: 'Finding object',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(FindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdFindingsId = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/findings/{id}/',
    tags: ['Findings'],
    summary: 'Update finding',
    successDescription: 'Finding object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      assignee: v.optional(AssigneeSchema),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      comment: v.optional(v.pipe(v.string(), v.description('User comment left on the finding.'))),
      cvss_score: v.optional(FindingCVSSScoreSchema),
      cvss_vector: v.optional(FindingCVSSVectorSchema),
      definition: v.optional(DefinitionSchema),
      evidence: v.optional(
        v.pipe(
          v.string(),
          v.description('Evidence for the finding.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      extra: v.optional(
        v.pipe(
          v.string(),
          v.description('Extra data for the finding.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      fix: v.optional(
        v.pipe(
          v.string(),
          v.description('Fix sugestion for the vulnerability and framework'),
          v.metadata({ readOnly: true }),
        ),
      ),
      insertion_point: v.optional(FindingInsertionPointSchema),
      labels: v.optional(
        v.pipe(v.array(v.string()), v.description('User labels for the finding.')),
      ),
      last_found: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date time of the last time the vulnerability was found.'),
          v.metadata({ examples: ['2018-02-19T18:58:50.906015Z'], readOnly: true }),
        ),
      ),
      method: v.optional(MethodSchema),
      parameter: v.optional(
        v.pipe(v.string(), v.description('Vulnerable paramenter.'), v.metadata({ readOnly: true })),
      ),
      params: v.optional(
        v.pipe(v.string(), v.description('Request parameters'), v.metadata({ readOnly: true })),
      ),
      path: v.optional(
        v.pipe(v.string(), v.description('Finding path.'), v.metadata({ readOnly: true })),
      ),
      reporter: v.optional(ReporterSchema),
      requests: v.optional(RequestsSchema),
      scans: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Scan ids where this finding was present.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      severity: v.optional(FindingSeveritySchema),
      state: v.optional(FindingStateSchema),
      target: v.optional(TargetSimpleSchema),
      url: v.optional(
        v.pipe(v.string(), v.description('Full finding URL'), v.metadata({ readOnly: true })),
      ),
      value: v.optional(
        v.pipe(v.string(), v.description('Value for parameter.'), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(FindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdFindingsId = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/findings/{id}/',
    tags: ['Findings'],
    summary: 'Partial update finding',
    successDescription: 'Finding object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      assignee: v.optional(AssigneeSchema),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      comment: v.optional(v.pipe(v.string(), v.description('User comment left on the finding.'))),
      cvss_score: v.optional(FindingCVSSScoreSchema),
      cvss_vector: v.optional(FindingCVSSVectorSchema),
      definition: v.optional(DefinitionSchema),
      evidence: v.optional(
        v.pipe(
          v.string(),
          v.description('Evidence for the finding.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      extra: v.optional(
        v.pipe(
          v.string(),
          v.description('Extra data for the finding.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      fix: v.optional(
        v.pipe(
          v.string(),
          v.description('Fix sugestion for the vulnerability and framework'),
          v.metadata({ readOnly: true }),
        ),
      ),
      insertion_point: v.optional(FindingInsertionPointSchema),
      labels: v.optional(
        v.pipe(v.array(v.string()), v.description('User labels for the finding.')),
      ),
      last_found: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date time of the last time the vulnerability was found.'),
          v.metadata({ examples: ['2018-02-19T18:58:50.906015Z'], readOnly: true }),
        ),
      ),
      method: v.optional(MethodSchema),
      parameter: v.optional(
        v.pipe(v.string(), v.description('Vulnerable paramenter.'), v.metadata({ readOnly: true })),
      ),
      params: v.optional(
        v.pipe(v.string(), v.description('Request parameters'), v.metadata({ readOnly: true })),
      ),
      path: v.optional(
        v.pipe(v.string(), v.description('Finding path.'), v.metadata({ readOnly: true })),
      ),
      reporter: v.optional(ReporterSchema),
      requests: v.optional(RequestsSchema),
      scans: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Scan ids where this finding was present.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      severity: v.optional(FindingSeveritySchema),
      state: v.optional(FindingStateSchema),
      target: v.optional(TargetSimpleSchema),
      url: v.optional(
        v.pipe(v.string(), v.description('Full finding URL'), v.metadata({ readOnly: true })),
      ),
      value: v.optional(
        v.pipe(v.string(), v.description('Value for parameter.'), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(FindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindingsIdIntegrationsJiraCloud = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
    tags: ['Jira Cloud Integration'],
    summary: 'Retrieve Jira Cloud finding configuration',
    successDescription: 'Jira Cloud Finding configuration',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(JiraFindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdFindingsIdIntegrationsJiraCloud = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
    tags: ['Jira Cloud Integration'],
    summary: 'Update Jira Cloud finding configuration',
    successDescription: 'Jira Cloud Finding configuration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      issue_id: v.optional(JiraIssueIdSchema),
      selective_sync: v.optional(JiraSelectiveSyncSchema),
    }),
  )
  .output(JiraFindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdFindingsIdIntegrationsJiraCloud = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/findings/{id}/integrations/jira-cloud/',
    tags: ['Jira Cloud Integration'],
    summary: 'Update Jira Cloud finding configuration',
    successDescription: 'Jira Cloud Finding configuration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      issue_id: v.optional(JiraIssueIdSchema),
      selective_sync: v.optional(JiraSelectiveSyncSchema),
    }),
  )
  .output(JiraFindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindingsIdIntegrationsJiraServer = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/{id}/integrations/jira-server/',
    tags: ['Jira Server Integration'],
    summary: 'Retrieve Jira Server finding configuration',
    successDescription: 'Jira Server finding configuration',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(JiraFindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdFindingsIdIntegrationsJiraServer = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/findings/{id}/integrations/jira-server/',
    tags: ['Jira Server Integration'],
    summary: 'Update Jira Server finding configuration',
    successDescription: 'Jira Server finding configuration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      issue_id: v.optional(JiraIssueIdSchema),
      selective_sync: v.optional(JiraSelectiveSyncSchema),
    }),
  )
  .output(JiraFindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdFindingsIdIntegrationsJiraServer = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/findings/{id}/integrations/jira-server/',
    tags: ['Jira Server Integration'],
    summary: 'Update Jira Server finding configuration',
    successDescription: 'Jira Server finding configuration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      issue_id: v.optional(JiraIssueIdSchema),
      selective_sync: v.optional(JiraSelectiveSyncSchema),
    }),
  )
  .output(JiraFindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindingsIdLog = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/{id}/log/',
    tags: ['Findings'],
    summary: 'Finding activity log.',
    description: 'Finding activity log.',
    successDescription: 'Finding activity log',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(v.array(ActivitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdFindingsIdRetest = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/findings/{id}/retest/',
    tags: ['Findings'],
    summary: 'Retest finding',
    successStatus: 201,
    successDescription: 'Scan object',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(ScanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdIntegrations = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/integrations/',
    tags: ['Integrations'],
    summary: 'Integrations available and installed for the target',
    successDescription: 'Available and installed integrations for the target',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(IntegrationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdIntegrationsJiraCloud = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/integrations/jira-cloud/',
    tags: ['Jira Cloud Integration'],
    summary: 'Retrieve Jira Cloud Target configuration',
    successDescription: 'Jira Cloud Target configuration',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(JiraScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdIntegrationsJiraCloud = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/integrations/jira-cloud/',
    tags: ['Jira Cloud Integration'],
    summary: 'Update Jira Cloud target configuration',
    successDescription: 'Jira Cloud Target configuration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      allow_jira: v.optional(JiraAllowJiraSchema),
      auto_sync: v.optional(JiraAutoSyncSchema),
      issue_type_id: v.optional(JiraIssueTypeIdSchema),
      priority_mapping: v.optional(JiraPriorityMappingSchema),
      project_id: v.optional(JiraProjectIdSchema),
      status_mapping: v.optional(JiraStatusMappingSchema),
    }),
  )
  .output(JiraScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdIntegrationsJiraCloud = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/integrations/jira-cloud/',
    tags: ['Jira Cloud Integration'],
    summary: 'Update Jira Cloud target configuration',
    successDescription: 'Jira Cloud Target configuration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      allow_jira: v.optional(JiraAllowJiraSchema),
      auto_sync: v.optional(JiraAutoSyncSchema),
      issue_type_id: v.optional(JiraIssueTypeIdSchema),
      priority_mapping: v.optional(JiraPriorityMappingSchema),
      project_id: v.optional(JiraProjectIdSchema),
      status_mapping: v.optional(JiraStatusMappingSchema),
    }),
  )
  .output(JiraScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdIntegrationsJiraServer = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/integrations/jira-server/',
    tags: ['Jira Server Integration'],
    summary: 'Retrieve Jira Server Target configuration',
    successDescription: 'Jira Server target configuration',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(JiraScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdIntegrationsJiraServer = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/integrations/jira-server/',
    tags: ['Jira Server Integration'],
    summary: 'Update Jira Server target configuration',
    successDescription: 'Jira Server target configuration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      allow_jira: v.optional(JiraAllowJiraSchema),
      auto_sync: v.optional(JiraAutoSyncSchema),
      issue_type_id: v.optional(JiraIssueTypeIdSchema),
      priority_mapping: v.optional(JiraPriorityMappingSchema),
      project_id: v.optional(JiraProjectIdSchema),
      status_mapping: v.optional(JiraStatusMappingSchema),
    }),
  )
  .output(JiraScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdIntegrationsJiraServer = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/integrations/jira-server/',
    tags: ['Jira Server Integration'],
    summary: 'Update Jira Server target configuration',
    successDescription: 'Jira Server target configuration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      allow_jira: v.optional(JiraAllowJiraSchema),
      auto_sync: v.optional(JiraAutoSyncSchema),
      issue_type_id: v.optional(JiraIssueTypeIdSchema),
      priority_mapping: v.optional(JiraPriorityMappingSchema),
      project_id: v.optional(JiraProjectIdSchema),
      status_mapping: v.optional(JiraStatusMappingSchema),
    }),
  )
  .output(JiraScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdIntegrationsSlack = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/integrations/slack/',
    tags: ['Slack Integration'],
    summary: 'Retrieve slack integration data',
    successDescription: 'Slack integration',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(SlackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdIntegrationsSlack = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/integrations/slack/',
    tags: ['Slack Integration'],
    summary: 'Update slack integration data',
    successDescription: 'Slack integration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      notify_finding_fixed: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Notify of fixed findings.')),
      ),
      notify_high_findings: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new high severity findings.'),
        ),
      ),
      notify_low_findings: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new low severity findings.'),
        ),
      ),
      notify_medium_findings: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new medium severity findings.'),
        ),
      ),
      notify_scan_completed: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Notify of completed scans.')),
      ),
      notify_scan_started: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Notify of started scans.')),
      ),
      webhook_url: v.optional(
        v.pipe(v.optional(v.string(), ''), v.description('Slack notification webhook url.')),
      ),
    }),
  )
  .output(SlackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdIntegrationsSlack = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/integrations/slack/',
    tags: ['Slack Integration'],
    summary: 'Update slack integration data',
    successDescription: 'Slack integration',
  })
  .input(
    v.object({
      target_id: IdSchema,
      notify_finding_fixed: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Notify of fixed findings.')),
      ),
      notify_high_findings: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new high severity findings.'),
        ),
      ),
      notify_low_findings: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new low severity findings.'),
        ),
      ),
      notify_medium_findings: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new medium severity findings.'),
        ),
      ),
      notify_scan_completed: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Notify of completed scans.')),
      ),
      notify_scan_started: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Notify of started scans.')),
      ),
      webhook_url: v.optional(
        v.pipe(v.optional(v.string(), ''), v.description('Slack notification webhook url.')),
      ),
    }),
  )
  .output(SlackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdKeys = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/keys/',
    tags: ['API Keys'],
    summary: 'List target specific API keys',
    successDescription: 'API Key list',
  })
  .input(
    v.object({
      target_id: IdSchema,
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(KeySchema), v.description('API key objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdKeys = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/keys/',
    tags: ['API Keys'],
    summary: 'Create target API key',
    successStatus: 201,
    successDescription: 'API Key object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: v.optional(IdSchema),
      key: v.optional(TokenSchema),
      name: v.optional(NameSchema),
    }),
  )
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdKeysId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/keys/{id}/',
    tags: ['API Keys'],
    summary: 'Retrieve target API key',
    successDescription: 'API Key object',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTargetsTargetIdKeysId = os
  .route({
    method: 'DELETE',
    path: '/targets/{target_id}/keys/{id}/',
    tags: ['API Keys'],
    summary: 'Delete target API key',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdRiskTrend = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/risk_trend/',
    tags: ['Statistics'],
    summary: 'Risk trend graph data',
    successDescription: 'Risk trend plot data',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(
    v.array(
      v.partial(
        v.object({
          '0': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date time'),
          ),
          '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdScanNow = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/scan_now/',
    tags: ['Scans'],
    summary: 'Start a scan on the target',
    successDescription: 'Scan object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      scan_profile: v.optional(
        v.pipe(
          v.picklist(['safe', 'normal', 'full', 'lightning']),
          v.description("Override the target's `scan_profile`.\n"),
        ),
      ),
    }),
  )
  .output(ScanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScans = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/',
    tags: ['Scans'],
    summary: 'List scans',
    successDescription: 'Scan list',
  })
  .input(
    v.object({
      target_id: IdSchema,
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
      started: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
      ),
      status: v.optional(ScanStatusSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(ScanSchema), v.description('Scan objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansDates = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/dates/',
    tags: ['Scans'],
    summary: 'Dates where scans have ocurred',
    successDescription: 'Dates for which there are scans',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Dates for which there are scans'),
      v.metadata({ examples: [['2017-06-12', '2017-06-22']] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansRetrievePage = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/retrieve_page/',
    tags: ['Scans'],
    summary: 'Scan page',
    description: 'Given a date return the page number',
    successDescription: 'Page number for supplied date',
  })
  .input(
    v.object({
      target_id: IdSchema,
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page number')) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/',
    tags: ['Scans'],
    summary: 'Retrieve scan',
    successDescription: 'Scan object',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(ScanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdScansIdCancel = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/scans/{id}/cancel/',
    tags: ['Scans'],
    summary: 'Cancel running scan',
    successDescription: 'Scan object',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(ScanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdEndpoints = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/endpoints/',
    tags: ['Scans'],
    summary: 'Scan endpoints file',
    successDescription: 'Endpoint list CSV file',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReport = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the report type specified for the target',
    successDescription: 'Scan report PDF',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReportDefault = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/default/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the default report type',
    successDescription: 'Scan report PDF',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReportOwasp = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/owasp/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the OWASP report type',
    successDescription: 'Scan report PDF',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReportPci = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/pci/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the PCI report type',
    successDescription: 'Scan report PDF',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScheduledscans = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scheduledscans/',
    tags: ['Scheduled'],
    summary: 'List scheduled scans',
    successDescription: 'Scheduled scan list',
  })
  .input(
    v.object({
      target_id: IdSchema,
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(ScheduledSchema), v.description('Scheduled scan objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdScheduledscans = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/scheduledscans/',
    tags: ['Scheduled'],
    summary: 'Create new scheduled scan',
    successStatus: 201,
    successDescription: 'Scheduled scan object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      date_time: ScanDateTimeSchema,
      recurrence: v.optional(RecurrenceSchema),
    }),
  )
  .output(ScheduledSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScheduledscansExpanded = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scheduledscans/expanded/',
    tags: ['Scheduled'],
    summary: 'List scheduled scans expanding recurrence',
    successDescription: 'Next scheduled scans',
  })
  .input(
    v.object({
      target_id: IdSchema,
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        results: v.pipe(v.array(ScheduledSchema), v.description('Scheduled scan objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScheduledscansId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scheduledscans/{id}/',
    tags: ['Scheduled'],
    summary: 'Retrieve a scheduled scan',
    successDescription: 'Scheduled scan object',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(ScheduledSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdScheduledscansId = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/scheduledscans/{id}/',
    tags: ['Scheduled'],
    summary: 'Update a scheduled scan',
    successDescription: 'Scheduled scan object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      date_time: ScanDateTimeSchema,
      recurrence: v.optional(RecurrenceSchema),
    }),
  )
  .output(ScheduledSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTargetsTargetIdScheduledscansId = os
  .route({
    method: 'DELETE',
    path: '/targets/{target_id}/scheduledscans/{id}/',
    tags: ['Scheduled'],
    summary: 'Delete',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdScheduledscansId = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/scheduledscans/{id}/',
    tags: ['Scheduled'],
    summary: 'Partial update',
    successDescription: 'Scheduled scan object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      date_time: ScanDateTimeSchema,
      recurrence: v.optional(RecurrenceSchema),
    }),
  )
  .output(ScheduledSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdSeverityTrend = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/severity_trend/',
    tags: ['Statistics'],
    summary: 'Severity trend graph data.',
    successDescription: 'Severity trend plot data',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(
    v.partial(
      v.object({
        results: v.partial(
          v.object({
            high: v.array(
              v.partial(
                v.object({
                  '0': v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date time'),
                  ),
                  '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
                }),
              ),
            ),
            low: v.array(
              v.partial(
                v.object({
                  '0': v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date time'),
                  ),
                  '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
                }),
              ),
            ),
            medium: v.array(
              v.partial(
                v.object({
                  '0': v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Date time'),
                  ),
                  '1': v.pipe(v.pipe(v.number(), v.integer()), v.description('Risk score')),
                }),
              ),
            ),
          }),
        ),
        step: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(''),
          v.metadata({ examples: [86400] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdSite = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/site/',
    tags: ['Site'],
    summary: "Retrieve target's site",
    deprecated: true,
    successDescription: 'Site object',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdSite = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/site/',
    tags: ['Site'],
    summary: "Update target's site",
    description: 'Note that the URL can only be set once.',
    deprecated: true,
    successDescription: 'Site object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      basic_auth: v.optional(BasicAuthSchema),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      cookies: v.optional(CookiesSchema),
      desc: v.optional(DescSchema),
      form_login: v.optional(FormLoginSchema),
      form_login_check_pattern: v.optional(FormLoginCheckPatternSchema),
      form_login_url: v.optional(FormLoginUrlSchema),
      has_basic_auth: v.optional(HasBasicAuthSchema),
      has_form_login: v.optional(HasFormLoginSchema),
      headers: v.optional(HeadersSchema),
      host: v.optional(SiteHostSchema),
      id: v.optional(IdSchema),
      name: v.optional(NameSchema),
      stack: v.optional(StackSchema),
      url: v.optional(SiteUrlSchema),
      verification_date: v.optional(VerificationDateSchema),
      verification_last_error: v.optional(VerificationLastErrorSchema),
      verification_method: v.optional(VerificationMethodSchema),
      verification_token: v.optional(VerificationTokenSchema),
      verified: v.optional(VerifiedSchema),
      whitelist: v.optional(WhitelistSchema),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdSite = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/site/',
    tags: ['Site'],
    summary: "Partial update target's site",
    description: 'Note that the URL can only be set once.',
    deprecated: true,
    successDescription: 'Site object',
  })
  .input(
    v.object({
      target_id: IdSchema,
      basic_auth: v.optional(BasicAuthSchema),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      cookies: v.optional(CookiesSchema),
      desc: v.optional(DescSchema),
      form_login: v.optional(FormLoginSchema),
      form_login_check_pattern: v.optional(FormLoginCheckPatternSchema),
      form_login_url: v.optional(FormLoginUrlSchema),
      has_basic_auth: v.optional(HasBasicAuthSchema),
      has_form_login: v.optional(HasFormLoginSchema),
      headers: v.optional(HeadersSchema),
      host: v.optional(SiteHostSchema),
      id: v.optional(IdSchema),
      name: v.optional(NameSchema),
      stack: v.optional(StackSchema),
      url: v.optional(SiteUrlSchema),
      verification_date: v.optional(VerificationDateSchema),
      verification_last_error: v.optional(VerificationLastErrorSchema),
      verification_method: v.optional(VerificationMethodSchema),
      verification_token: v.optional(VerificationTokenSchema),
      verified: v.optional(VerifiedSchema),
      whitelist: v.optional(WhitelistSchema),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdSiteVerify = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/site/verify/',
    tags: ['Site'],
    summary: 'Verify site ownership',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(v.object({ target_id: IdSchema, type: VerificationTypeSchema }))
  .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdTopVulns = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/top_vulns/',
    tags: ['Statistics'],
    summary: 'Top 5 vulnerabilities',
    successDescription: 'Top vulnerabilities plot data',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(
    v.array(
      v.partial(
        v.object({
          '0': v.pipe(v.string(), v.description('Vulnerability name')),
          '1': v.pipe(v.string(), v.description('Vulnerability count')),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdWebhooks = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/webhooks/',
    tags: ['Events'],
    summary: 'List target webhooks',
    successDescription: 'Webhook list',
  })
  .input(v.object({ target_id: IdSchema }))
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(WebhookSchema), v.description('Webhook objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdWebhooks = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/webhooks/',
    tags: ['Events'],
    summary: 'Create new target webhook',
    successStatus: 201,
    successDescription: 'Webhooks',
  })
  .input(
    v.object({
      target_id: IdSchema,
      api_version: v.optional(WebhookApiVersionSchema),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      check_cert: v.optional(WebhookCheckCertSchema),
      created: v.optional(ChangedSchema),
      created_by: v.optional(ChangedBySchema),
      id: v.optional(IdSchema),
      name: v.optional(NameSchema),
      url: WebhookURLSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdWebhooksId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/webhooks/{id}/',
    tags: ['Events'],
    summary: 'Retrieve target webhook',
    successDescription: 'Webhooks',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTargetsTargetIdWebhooksId = os
  .route({
    method: 'PUT',
    path: '/targets/{target_id}/webhooks/{id}/',
    tags: ['Events'],
    summary: 'Update target webhook',
    successDescription: 'Webhooks',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      api_version: v.optional(WebhookApiVersionSchema),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      check_cert: v.optional(WebhookCheckCertSchema),
      created: v.optional(ChangedSchema),
      created_by: v.optional(ChangedBySchema),
      name: v.optional(NameSchema),
      url: WebhookURLSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTargetsTargetIdWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/targets/{target_id}/webhooks/{id}/',
    tags: ['Events'],
    summary: 'Delete target webhook',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdWebhooksId = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/webhooks/{id}/',
    tags: ['Events'],
    summary: 'Partial update target webhook',
    successDescription: 'Webhooks',
  })
  .input(
    v.object({
      target_id: IdSchema,
      id: IdSchema,
      api_version: v.optional(WebhookApiVersionSchema),
      changed: v.optional(ChangedSchema),
      changed_by: v.optional(ChangedBySchema),
      check_cert: v.optional(WebhookCheckCertSchema),
      created: v.optional(ChangedSchema),
      created_by: v.optional(ChangedBySchema),
      name: v.optional(NameSchema),
      url: WebhookURLSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
