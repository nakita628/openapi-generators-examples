import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type({
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'pagination_count?': PaginationCountSchema,
      'results?': type(TargetSchema).array().describe('Target objects'),
    }),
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
    type({
      'results?': type({
        'high?': type('number.integer').describe(
          'Average fix time in seconds for high severity findings',
        ),
        'low?': type('number.integer').describe(
          'Average fix time in seconds for low severity findings',
        ),
        'medium?': type('number.integer').describe(
          'Average fix time in seconds for medium severity findings',
        ),
      }),
    }),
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
    type({
      '0?': type({
        '0?': type('string').describe('needing attention'),
        '1?': type('number.integer').describe('Number of targets'),
        '2?': type('string').describe('needs_atention'),
      }).describe(
        'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
      ),
      '1?': type({
        '0?': type('string').describe('no issues found'),
        '1?': type('number.integer').describe('Number of targets'),
        '2?': type('string').describe('no_issues_found'),
      }).describe(
        'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
      ),
    }),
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
    type(
      type({
        'highs?': type('number.integer').describe('Number of high severity findings'),
        'id?': type('string').describe('Target id'),
        'lows?': type('number.integer').describe('Number of low severity findings'),
        'mediums?': type('number.integer').describe('Number of medium severity findings'),
        'name?': type('string').describe('Name'),
        'url?': type('string').describe("Target's site URL"),
      }),
    ).array(),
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
    type(
      type({
        '0?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time'),
        '1?': type('number.integer').describe('Risk score'),
      }),
    ).array(),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
      'started?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).array(),
      ),
      'status?': ScanStatusSchema,
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(ScanSchema).array().describe('Scan objects'),
    }),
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
    type({
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'results?': type(ScheduledSchema).array().describe('Scheduled scan objects') }))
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
    type({
      'results?': type({
        'high?': type(
          type({
            '0?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date time'),
            '1?': type('number.integer').describe('Risk score'),
          }),
        ).array(),
        'low?': type(
          type({
            '0?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date time'),
            '1?': type('number.integer').describe('Risk score'),
          }),
        ).array(),
        'medium?': type(
          type({
            '0?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date time'),
            '1?': type('number.integer').describe('Risk score'),
          }),
        ).array(),
      }),
      'step?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe(''),
    }),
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
    type(
      type({
        '0?': type('string').describe('Vulnerability name'),
        '1?': type('string').describe('Vulnerability count'),
      }),
    ).array(),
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
    type({
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'pagination_count?': PaginationCountSchema,
      'results?': type(TargetSchema).array().describe('Target objects'),
    }),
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
  .input(type({ id: IdSchema }))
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
    type({
      id: IdSchema,
      'allowed_scan_profiles?': type(
        type({
          'id?': ScanProfileSchema,
          'name?': type('string').describe('Name of the scan profile.'),
        }),
      )
        .array()
        .describe('Valid scan profiles for the target.'),
      'assets?': type(AssetSchema).array().describe('Secondary domains that should be scanned'),
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'connected_target?': ConnectedTargetSchema,
      'enabled?': EnabledSchema,
      'environment?': EnvironmentSchema,
      'labels?': type('string[]').describe(
        'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
      ),
      'name?': NameSchema,
      'report_type?': ReportTypeSchema,
      'scan_profile?': ScanProfileSchema,
      'site?': SiteSchema,
      'type?': TargetTypeSchema,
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
  .input(type({ id: IdSchema }))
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
    type({
      id: IdSchema,
      'allowed_scan_profiles?': type(
        type({
          'id?': ScanProfileSchema,
          'name?': type('string').describe('Name of the scan profile.'),
        }),
      )
        .array()
        .describe('Valid scan profiles for the target.'),
      'assets?': type(AssetSchema).array().describe('Secondary domains that should be scanned'),
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'connected_target?': ConnectedTargetSchema,
      'enabled?': EnabledSchema,
      'environment?': EnvironmentSchema,
      'labels?': type('string[]').describe(
        'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
      ),
      'name?': NameSchema,
      'report_type?': ReportTypeSchema,
      'scan_profile?': ScanProfileSchema,
      'site?': SiteSchema,
      'type?': TargetTypeSchema,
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
    type({
      target_id: IdSchema,
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(AssetSchema).array().describe('Asset objects.'),
    }),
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
    type({
      target_id: IdSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'cookies?': CookiesSchema,
      'desc?': DescSchema,
      'headers?': HeadersSchema,
      'host?': HostSchema,
      'id?': IdSchema,
      'include?': IncludeSchema,
      'name?': NameSchema,
      'stack?': StackSchema,
      'verification_date?': VerificationDateSchema,
      'verification_last_error?': VerificationLastErrorSchema,
      'verification_method?': VerificationMethodSchema,
      'verification_token?': VerificationTokenSchema,
      'verified?': VerifiedSchema,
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'cookies?': CookiesSchema,
      'desc?': DescSchema,
      'headers?': HeadersSchema,
      'host?': HostSchema,
      'include?': IncludeSchema,
      'name?': NameSchema,
      'stack?': StackSchema,
      'verification_date?': VerificationDateSchema,
      'verification_last_error?': VerificationLastErrorSchema,
      'verification_method?': VerificationMethodSchema,
      'verification_token?': VerificationTokenSchema,
      'verified?': VerifiedSchema,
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'cookies?': CookiesSchema,
      'desc?': DescSchema,
      'headers?': HeadersSchema,
      'host?': HostSchema,
      'include?': IncludeSchema,
      'name?': NameSchema,
      'stack?': StackSchema,
      'verification_date?': VerificationDateSchema,
      'verification_last_error?': VerificationLastErrorSchema,
      'verification_method?': VerificationMethodSchema,
      'verification_token?': VerificationTokenSchema,
      'verified?': VerifiedSchema,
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
  .input(type({ target_id: IdSchema, id: IdSchema, type: VerificationTypeSchema }))
  .output(type({ 'message?': type('string').describe('Message') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdAverageFixTime = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/average_fix_time/',
    tags: ['Statistics'],
    summary: 'Average vulnerability trend graph data',
    successDescription: 'Average fix time plot data',
  })
  .input(type({ target_id: IdSchema }))
  .output(
    type({
      'results?': type({
        'high?': type('number.integer').describe(
          'Average fix time in seconds for high severity findings',
        ),
        'low?': type('number.integer').describe(
          'Average fix time in seconds for low severity findings',
        ),
        'medium?': type('number.integer').describe(
          'Average fix time in seconds for medium severity findings',
        ),
      }),
    }),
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
  .input(type({ target_id: IdSchema }))
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(EventSchema).array().describe('Event objects'),
    }),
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      'scan?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'severity?': FindingSeveritySchema,
      'state?': FindingStateSchema,
      'assignee?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(FindingSchema).array().describe('Finding objects.'),
    }),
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
  .input(type({ target_id: IdSchema, ids: type('string[]').describe('Array of finding ids') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTargetsTargetIdFindingsBulkRetest = os
  .route({
    method: 'POST',
    path: '/targets/{target_id}/findings/bulk/retest/',
    tags: ['Findings'],
    summary: 'Bulk retest findings',
    successDescription: 'List of assessment IDs.\n',
  })
  .input(type({ target_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdFindingsBulkUpdate = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/findings/bulk/update/',
    tags: ['Findings'],
    summary: 'Bulk update findings',
    successDescription: 'Success',
  })
  .input(type({ target_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindingsReport = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/report/',
    tags: ['Findings'],
    summary: 'Retrieve finding report PDF format',
    successDescription: 'Scan report PDF',
  })
  .input(type({ target_id: IdSchema, token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindingsId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/{id}/',
    tags: ['Findings'],
    summary: 'Retrieve finding',
    successDescription: 'Finding object',
  })
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'assignee?': AssigneeSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'comment?': type('string').describe('User comment left on the finding.'),
      'cvss_score?': FindingCVSSScoreSchema,
      'cvss_vector?': FindingCVSSVectorSchema,
      'definition?': DefinitionSchema,
      'evidence?': type('string').describe('Evidence for the finding.'),
      'extra?': type('string').describe('Extra data for the finding.'),
      'fix?': type('string').describe('Fix sugestion for the vulnerability and framework'),
      'insertion_point?': FindingInsertionPointSchema,
      'labels?': type('string[]').describe('User labels for the finding.'),
      'last_found?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date time of the last time the vulnerability was found.'),
      'method?': MethodSchema,
      'parameter?': type('string').describe('Vulnerable paramenter.'),
      'params?': type('string').describe('Request parameters'),
      'path?': type('string').describe('Finding path.'),
      'reporter?': ReporterSchema,
      'requests?': RequestsSchema,
      'scans?': type('string[]').describe('Scan ids where this finding was present.'),
      'severity?': FindingSeveritySchema,
      'state?': FindingStateSchema,
      'target?': TargetSimpleSchema,
      'url?': type('string').describe('Full finding URL'),
      'value?': type('string').describe('Value for parameter.'),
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'assignee?': AssigneeSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'comment?': type('string').describe('User comment left on the finding.'),
      'cvss_score?': FindingCVSSScoreSchema,
      'cvss_vector?': FindingCVSSVectorSchema,
      'definition?': DefinitionSchema,
      'evidence?': type('string').describe('Evidence for the finding.'),
      'extra?': type('string').describe('Extra data for the finding.'),
      'fix?': type('string').describe('Fix sugestion for the vulnerability and framework'),
      'insertion_point?': FindingInsertionPointSchema,
      'labels?': type('string[]').describe('User labels for the finding.'),
      'last_found?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date time of the last time the vulnerability was found.'),
      'method?': MethodSchema,
      'parameter?': type('string').describe('Vulnerable paramenter.'),
      'params?': type('string').describe('Request parameters'),
      'path?': type('string').describe('Finding path.'),
      'reporter?': ReporterSchema,
      'requests?': RequestsSchema,
      'scans?': type('string[]').describe('Scan ids where this finding was present.'),
      'severity?': FindingSeveritySchema,
      'state?': FindingStateSchema,
      'target?': TargetSimpleSchema,
      'url?': type('string').describe('Full finding URL'),
      'value?': type('string').describe('Value for parameter.'),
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'issue_id?': JiraIssueIdSchema,
      'selective_sync?': JiraSelectiveSyncSchema,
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'issue_id?': JiraIssueIdSchema,
      'selective_sync?': JiraSelectiveSyncSchema,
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'issue_id?': JiraIssueIdSchema,
      'selective_sync?': JiraSelectiveSyncSchema,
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'issue_id?': JiraIssueIdSchema,
      'selective_sync?': JiraSelectiveSyncSchema,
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
  .output(type(ActivitySchema).array())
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
  .input(type({ target_id: IdSchema }))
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
  .input(type({ target_id: IdSchema }))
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
    type({
      target_id: IdSchema,
      'allow_jira?': JiraAllowJiraSchema,
      'auto_sync?': JiraAutoSyncSchema,
      'issue_type_id?': JiraIssueTypeIdSchema,
      'priority_mapping?': JiraPriorityMappingSchema,
      'project_id?': JiraProjectIdSchema,
      'status_mapping?': JiraStatusMappingSchema,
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
    type({
      target_id: IdSchema,
      'allow_jira?': JiraAllowJiraSchema,
      'auto_sync?': JiraAutoSyncSchema,
      'issue_type_id?': JiraIssueTypeIdSchema,
      'priority_mapping?': JiraPriorityMappingSchema,
      'project_id?': JiraProjectIdSchema,
      'status_mapping?': JiraStatusMappingSchema,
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
  .input(type({ target_id: IdSchema }))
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
    type({
      target_id: IdSchema,
      'allow_jira?': JiraAllowJiraSchema,
      'auto_sync?': JiraAutoSyncSchema,
      'issue_type_id?': JiraIssueTypeIdSchema,
      'priority_mapping?': JiraPriorityMappingSchema,
      'project_id?': JiraProjectIdSchema,
      'status_mapping?': JiraStatusMappingSchema,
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
    type({
      target_id: IdSchema,
      'allow_jira?': JiraAllowJiraSchema,
      'auto_sync?': JiraAutoSyncSchema,
      'issue_type_id?': JiraIssueTypeIdSchema,
      'priority_mapping?': JiraPriorityMappingSchema,
      'project_id?': JiraProjectIdSchema,
      'status_mapping?': JiraStatusMappingSchema,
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
  .input(type({ target_id: IdSchema }))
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
    type({
      target_id: IdSchema,
      'notify_finding_fixed?': type('boolean').describe('Notify of fixed findings.'),
      'notify_high_findings?': type('boolean').describe('Notify of new high severity findings.'),
      'notify_low_findings?': type('boolean').describe('Notify of new low severity findings.'),
      'notify_medium_findings?': type('boolean').describe(
        'Notify of new medium severity findings.',
      ),
      'notify_scan_completed?': type('boolean').describe('Notify of completed scans.'),
      'notify_scan_started?': type('boolean').describe('Notify of started scans.'),
      'webhook_url?': type('string').describe('Slack notification webhook url.'),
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
    type({
      target_id: IdSchema,
      'notify_finding_fixed?': type('boolean').describe('Notify of fixed findings.'),
      'notify_high_findings?': type('boolean').describe('Notify of new high severity findings.'),
      'notify_low_findings?': type('boolean').describe('Notify of new low severity findings.'),
      'notify_medium_findings?': type('boolean').describe(
        'Notify of new medium severity findings.',
      ),
      'notify_scan_completed?': type('boolean').describe('Notify of completed scans.'),
      'notify_scan_started?': type('boolean').describe('Notify of started scans.'),
      'webhook_url?': type('string').describe('Slack notification webhook url.'),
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
    type({
      target_id: IdSchema,
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(KeySchema).array().describe('API key objects'),
    }),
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
  .input(type({ target_id: IdSchema, 'id?': IdSchema, 'key?': TokenSchema, 'name?': NameSchema }))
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdRiskTrend = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/risk_trend/',
    tags: ['Statistics'],
    summary: 'Risk trend graph data',
    successDescription: 'Risk trend plot data',
  })
  .input(type({ target_id: IdSchema }))
  .output(
    type(
      type({
        '0?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time'),
        '1?': type('number.integer').describe('Risk score'),
      }),
    ).array(),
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
    type({
      target_id: IdSchema,
      'scan_profile?': type("'safe' | 'normal' | 'full' | 'lightning'").describe(
        "Override the target's `scan_profile`.\n",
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
    type({
      target_id: IdSchema,
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
      'started?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).array(),
      ),
      'status?': ScanStatusSchema,
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(ScanSchema).array().describe('Scan objects'),
    }),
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
  .input(type({ target_id: IdSchema }))
  .output(
    type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .array()
      .describe('Dates for which there are scans'),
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
    type({
      target_id: IdSchema,
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  )
  .output(type({ 'page?': type('number.integer').describe('Page number') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/',
    tags: ['Scans'],
    summary: 'Retrieve scan',
    successDescription: 'Scan object',
  })
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReport = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the report type specified for the target',
    successDescription: 'Scan report PDF',
  })
  .input(type({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReportDefault = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/default/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the default report type',
    successDescription: 'Scan report PDF',
  })
  .input(type({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReportOwasp = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/owasp/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the OWASP report type',
    successDescription: 'Scan report PDF',
  })
  .input(type({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReportPci = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/pci/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the PCI report type',
    successDescription: 'Scan report PDF',
  })
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(ScheduledSchema).array().describe('Scheduled scan objects'),
    }),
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
    type({ target_id: IdSchema, date_time: ScanDateTimeSchema, 'recurrence?': RecurrenceSchema }),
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
    type({
      target_id: IdSchema,
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'results?': type(ScheduledSchema).array().describe('Scheduled scan objects') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScheduledscansId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scheduledscans/{id}/',
    tags: ['Scheduled'],
    summary: 'Retrieve a scheduled scan',
    successDescription: 'Scheduled scan object',
  })
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      date_time: ScanDateTimeSchema,
      'recurrence?': RecurrenceSchema,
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      date_time: ScanDateTimeSchema,
      'recurrence?': RecurrenceSchema,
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
  .input(type({ target_id: IdSchema }))
  .output(
    type({
      'results?': type({
        'high?': type(
          type({
            '0?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date time'),
            '1?': type('number.integer').describe('Risk score'),
          }),
        ).array(),
        'low?': type(
          type({
            '0?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date time'),
            '1?': type('number.integer').describe('Risk score'),
          }),
        ).array(),
        'medium?': type(
          type({
            '0?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Date time'),
            '1?': type('number.integer').describe('Risk score'),
          }),
        ).array(),
      }),
      'step?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe(''),
    }),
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
  .input(type({ target_id: IdSchema }))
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
    type({
      target_id: IdSchema,
      'basic_auth?': BasicAuthSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'cookies?': CookiesSchema,
      'desc?': DescSchema,
      'form_login?': FormLoginSchema,
      'form_login_check_pattern?': FormLoginCheckPatternSchema,
      'form_login_url?': FormLoginUrlSchema,
      'has_basic_auth?': HasBasicAuthSchema,
      'has_form_login?': HasFormLoginSchema,
      'headers?': HeadersSchema,
      'host?': SiteHostSchema,
      'id?': IdSchema,
      'name?': NameSchema,
      'stack?': StackSchema,
      'url?': SiteUrlSchema,
      'verification_date?': VerificationDateSchema,
      'verification_last_error?': VerificationLastErrorSchema,
      'verification_method?': VerificationMethodSchema,
      'verification_token?': VerificationTokenSchema,
      'verified?': VerifiedSchema,
      'whitelist?': WhitelistSchema,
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
    type({
      target_id: IdSchema,
      'basic_auth?': BasicAuthSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'cookies?': CookiesSchema,
      'desc?': DescSchema,
      'form_login?': FormLoginSchema,
      'form_login_check_pattern?': FormLoginCheckPatternSchema,
      'form_login_url?': FormLoginUrlSchema,
      'has_basic_auth?': HasBasicAuthSchema,
      'has_form_login?': HasFormLoginSchema,
      'headers?': HeadersSchema,
      'host?': SiteHostSchema,
      'id?': IdSchema,
      'name?': NameSchema,
      'stack?': StackSchema,
      'url?': SiteUrlSchema,
      'verification_date?': VerificationDateSchema,
      'verification_last_error?': VerificationLastErrorSchema,
      'verification_method?': VerificationMethodSchema,
      'verification_token?': VerificationTokenSchema,
      'verified?': VerifiedSchema,
      'whitelist?': WhitelistSchema,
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
  .input(type({ target_id: IdSchema, type: VerificationTypeSchema }))
  .output(type({ 'message?': type('string').describe('Message') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdTopVulns = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/top_vulns/',
    tags: ['Statistics'],
    summary: 'Top 5 vulnerabilities',
    successDescription: 'Top vulnerabilities plot data',
  })
  .input(type({ target_id: IdSchema }))
  .output(
    type(
      type({
        '0?': type('string').describe('Vulnerability name'),
        '1?': type('string').describe('Vulnerability count'),
      }),
    ).array(),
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
  .input(type({ target_id: IdSchema }))
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(WebhookSchema).array().describe('Webhook objects'),
    }),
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
    type({
      target_id: IdSchema,
      'api_version?': WebhookApiVersionSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'check_cert?': WebhookCheckCertSchema,
      'created?': ChangedSchema,
      'created_by?': ChangedBySchema,
      'id?': IdSchema,
      'name?': NameSchema,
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'api_version?': WebhookApiVersionSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'check_cert?': WebhookCheckCertSchema,
      'created?': ChangedSchema,
      'created_by?': ChangedBySchema,
      'name?': NameSchema,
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
  .input(type({ target_id: IdSchema, id: IdSchema }))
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
    type({
      target_id: IdSchema,
      id: IdSchema,
      'api_version?': WebhookApiVersionSchema,
      'changed?': ChangedSchema,
      'changed_by?': ChangedBySchema,
      'check_cert?': WebhookCheckCertSchema,
      'created?': ChangedSchema,
      'created_by?': ChangedBySchema,
      'name?': NameSchema,
      url: WebhookURLSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
