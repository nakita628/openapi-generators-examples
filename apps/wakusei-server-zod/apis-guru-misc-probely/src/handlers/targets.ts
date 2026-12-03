import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      pagination_count: PaginationCountSchema.exactOptional(),
      results: z.array(TargetSchema).meta({ description: 'Target objects' }).exactOptional(),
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
    z.object({
      results: z
        .object({
          high: z
            .int()
            .meta({
              description: 'Average fix time in seconds for high severity findings',
              examples: [2],
            })
            .exactOptional(),
          low: z
            .int()
            .meta({
              description: 'Average fix time in seconds for low severity findings',
              examples: [3],
            })
            .exactOptional(),
          medium: z
            .int()
            .meta({
              description: 'Average fix time in seconds for medium severity findings',
              examples: [5],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      '0': z
        .object({
          '0': z
            .string()
            .default('needing attention')
            .meta({ description: 'needing attention' })
            .exactOptional(),
          '1': z.int().meta({ description: 'Number of targets' }).exactOptional(),
          '2': z
            .string()
            .default('needs_atention')
            .meta({ description: 'needs_atention' })
            .exactOptional(),
        })
        .meta({
          description:
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        })
        .exactOptional(),
      '1': z
        .object({
          '0': z
            .string()
            .default('no issues found')
            .meta({ description: 'no issues found' })
            .exactOptional(),
          '1': z.int().meta({ description: 'Number of targets' }).exactOptional(),
          '2': z
            .string()
            .default('no_issues_found')
            .meta({ description: 'no_issues_found' })
            .exactOptional(),
        })
        .meta({
          description:
            'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        })
        .exactOptional(),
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
    z.array(
      z.object({
        highs: z
          .int()
          .meta({ description: 'Number of high severity findings', examples: [3] })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Target id', examples: ['QJxMvgPebu0e'] })
          .exactOptional(),
        lows: z
          .int()
          .meta({ description: 'Number of low severity findings', examples: [4] })
          .exactOptional(),
        mediums: z
          .int()
          .meta({ description: 'Number of medium severity findings', examples: [8] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name', examples: ['Probely'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: "Target's site URL", examples: ['https://probely.com'] })
          .exactOptional(),
      }),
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
    z.array(
      z.object({
        '0': z.iso.datetime({ offset: true }).meta({ description: 'Date time' }).exactOptional(),
        '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
      }),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
      started: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.iso.date()),
        )
        .exactOptional(),
      status: ScanStatusSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(ScanSchema).meta({ description: 'Scan objects' }).exactOptional(),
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
    z.object({
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      results: z
        .array(ScheduledSchema)
        .meta({ description: 'Scheduled scan objects' })
        .exactOptional(),
    }),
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
    z.object({
      results: z
        .object({
          high: z
            .array(
              z.object({
                '0': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date time' })
                  .exactOptional(),
                '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
              }),
            )
            .exactOptional(),
          low: z
            .array(
              z.object({
                '0': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date time' })
                  .exactOptional(),
                '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
              }),
            )
            .exactOptional(),
          medium: z
            .array(
              z.object({
                '0': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date time' })
                  .exactOptional(),
                '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      step: z
        .float32()
        .meta({ description: '', examples: [86400] })
        .exactOptional(),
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
    z.array(
      z.object({
        '0': z.string().meta({ description: 'Vulnerability name' }).exactOptional(),
        '1': z.string().meta({ description: 'Vulnerability count' }).exactOptional(),
      }),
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
    z.object({
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      pagination_count: PaginationCountSchema.exactOptional(),
      results: z.array(TargetSchema).meta({ description: 'Target objects' }).exactOptional(),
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
  .input(z.object({ id: IdSchema }))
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
    z.object({
      id: IdSchema,
      allowed_scan_profiles: z
        .array(
          z.object({
            id: ScanProfileSchema.exactOptional(),
            name: z.string().meta({ description: 'Name of the scan profile.' }).exactOptional(),
          }),
        )
        .meta({ description: 'Valid scan profiles for the target.', readOnly: true })
        .exactOptional(),
      assets: z
        .array(AssetSchema)
        .meta({ description: 'Secondary domains that should be scanned', readOnly: true })
        .exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      connected_target: ConnectedTargetSchema.exactOptional(),
      enabled: EnabledSchema.exactOptional(),
      environment: EnvironmentSchema.exactOptional(),
      labels: z
        .array(z.string())
        .meta({
          description:
            'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
        })
        .exactOptional(),
      name: NameSchema.exactOptional(),
      report_type: ReportTypeSchema.exactOptional(),
      scan_profile: ScanProfileSchema.exactOptional(),
      site: SiteSchema.exactOptional(),
      type: TargetTypeSchema.exactOptional(),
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
  .input(z.object({ id: IdSchema }))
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
    z.object({
      id: IdSchema,
      allowed_scan_profiles: z
        .array(
          z.object({
            id: ScanProfileSchema.exactOptional(),
            name: z.string().meta({ description: 'Name of the scan profile.' }).exactOptional(),
          }),
        )
        .meta({ description: 'Valid scan profiles for the target.', readOnly: true })
        .exactOptional(),
      assets: z
        .array(AssetSchema)
        .meta({ description: 'Secondary domains that should be scanned', readOnly: true })
        .exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      connected_target: ConnectedTargetSchema.exactOptional(),
      enabled: EnabledSchema.exactOptional(),
      environment: EnvironmentSchema.exactOptional(),
      labels: z
        .array(z.string())
        .meta({
          description:
            'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
        })
        .exactOptional(),
      name: NameSchema.exactOptional(),
      report_type: ReportTypeSchema.exactOptional(),
      scan_profile: ScanProfileSchema.exactOptional(),
      site: SiteSchema.exactOptional(),
      type: TargetTypeSchema.exactOptional(),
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
    z.object({
      target_id: IdSchema,
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(AssetSchema).meta({ description: 'Asset objects.' }).exactOptional(),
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
    z.object({
      target_id: IdSchema,
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      cookies: CookiesSchema.exactOptional(),
      desc: DescSchema.exactOptional(),
      headers: HeadersSchema.exactOptional(),
      host: HostSchema.exactOptional(),
      id: IdSchema.exactOptional(),
      include: IncludeSchema.exactOptional(),
      name: NameSchema.exactOptional(),
      stack: StackSchema.exactOptional(),
      verification_date: VerificationDateSchema.exactOptional(),
      verification_last_error: VerificationLastErrorSchema.exactOptional(),
      verification_method: VerificationMethodSchema.exactOptional(),
      verification_token: VerificationTokenSchema.exactOptional(),
      verified: VerifiedSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      cookies: CookiesSchema.exactOptional(),
      desc: DescSchema.exactOptional(),
      headers: HeadersSchema.exactOptional(),
      host: HostSchema.exactOptional(),
      include: IncludeSchema.exactOptional(),
      name: NameSchema.exactOptional(),
      stack: StackSchema.exactOptional(),
      verification_date: VerificationDateSchema.exactOptional(),
      verification_last_error: VerificationLastErrorSchema.exactOptional(),
      verification_method: VerificationMethodSchema.exactOptional(),
      verification_token: VerificationTokenSchema.exactOptional(),
      verified: VerifiedSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      cookies: CookiesSchema.exactOptional(),
      desc: DescSchema.exactOptional(),
      headers: HeadersSchema.exactOptional(),
      host: HostSchema.exactOptional(),
      include: IncludeSchema.exactOptional(),
      name: NameSchema.exactOptional(),
      stack: StackSchema.exactOptional(),
      verification_date: VerificationDateSchema.exactOptional(),
      verification_last_error: VerificationLastErrorSchema.exactOptional(),
      verification_method: VerificationMethodSchema.exactOptional(),
      verification_token: VerificationTokenSchema.exactOptional(),
      verified: VerifiedSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema, type: VerificationTypeSchema }))
  .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdAverageFixTime = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/average_fix_time/',
    tags: ['Statistics'],
    summary: 'Average vulnerability trend graph data',
    successDescription: 'Average fix time plot data',
  })
  .input(z.object({ target_id: IdSchema }))
  .output(
    z.object({
      results: z
        .object({
          high: z
            .int()
            .meta({
              description: 'Average fix time in seconds for high severity findings',
              examples: [2],
            })
            .exactOptional(),
          low: z
            .int()
            .meta({
              description: 'Average fix time in seconds for low severity findings',
              examples: [3],
            })
            .exactOptional(),
          medium: z
            .int()
            .meta({
              description: 'Average fix time in seconds for medium severity findings',
              examples: [5],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ target_id: IdSchema }))
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(EventSchema).meta({ description: 'Event objects' }).exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      scan: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      severity: FindingSeveritySchema.exactOptional(),
      state: FindingStateSchema.exactOptional(),
      assignee: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      label: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(FindingSchema).meta({ description: 'Finding objects.' }).exactOptional(),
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
  .input(
    z.object({
      target_id: IdSchema,
      ids: z.array(z.string()).meta({ description: 'Array of finding ids' }),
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
  .input(z.object({ target_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTargetsTargetIdFindingsBulkUpdate = os
  .route({
    method: 'PATCH',
    path: '/targets/{target_id}/findings/bulk/update/',
    tags: ['Findings'],
    summary: 'Bulk update findings',
    successDescription: 'Success',
  })
  .input(z.object({ target_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindingsReport = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/report/',
    tags: ['Findings'],
    summary: 'Retrieve finding report PDF format',
    successDescription: 'Scan report PDF',
  })
  .input(z.object({ target_id: IdSchema, token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdFindingsId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/findings/{id}/',
    tags: ['Findings'],
    summary: 'Retrieve finding',
    successDescription: 'Finding object',
  })
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      assignee: AssigneeSchema.exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      comment: z
        .string()
        .meta({ description: 'User comment left on the finding.' })
        .exactOptional(),
      cvss_score: FindingCVSSScoreSchema.exactOptional(),
      cvss_vector: FindingCVSSVectorSchema.exactOptional(),
      definition: DefinitionSchema.exactOptional(),
      evidence: z
        .string()
        .meta({ description: 'Evidence for the finding.', readOnly: true })
        .exactOptional(),
      extra: z
        .string()
        .meta({ description: 'Extra data for the finding.', readOnly: true })
        .exactOptional(),
      fix: z
        .string()
        .meta({ description: 'Fix sugestion for the vulnerability and framework', readOnly: true })
        .exactOptional(),
      insertion_point: FindingInsertionPointSchema.exactOptional(),
      labels: z
        .array(z.string())
        .meta({ description: 'User labels for the finding.' })
        .exactOptional(),
      last_found: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Date time of the last time the vulnerability was found.',
          examples: ['2018-02-19T18:58:50.906015Z'],
          readOnly: true,
        })
        .exactOptional(),
      method: MethodSchema.exactOptional(),
      parameter: z
        .string()
        .meta({ description: 'Vulnerable paramenter.', readOnly: true })
        .exactOptional(),
      params: z
        .string()
        .meta({ description: 'Request parameters', readOnly: true })
        .exactOptional(),
      path: z.string().meta({ description: 'Finding path.', readOnly: true }).exactOptional(),
      reporter: ReporterSchema.exactOptional(),
      requests: RequestsSchema.exactOptional(),
      scans: z
        .array(z.string())
        .meta({ description: 'Scan ids where this finding was present.', readOnly: true })
        .exactOptional(),
      severity: FindingSeveritySchema.exactOptional(),
      state: FindingStateSchema.exactOptional(),
      target: TargetSimpleSchema.exactOptional(),
      url: z.string().meta({ description: 'Full finding URL', readOnly: true }).exactOptional(),
      value: z
        .string()
        .meta({ description: 'Value for parameter.', readOnly: true })
        .exactOptional(),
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      assignee: AssigneeSchema.exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      comment: z
        .string()
        .meta({ description: 'User comment left on the finding.' })
        .exactOptional(),
      cvss_score: FindingCVSSScoreSchema.exactOptional(),
      cvss_vector: FindingCVSSVectorSchema.exactOptional(),
      definition: DefinitionSchema.exactOptional(),
      evidence: z
        .string()
        .meta({ description: 'Evidence for the finding.', readOnly: true })
        .exactOptional(),
      extra: z
        .string()
        .meta({ description: 'Extra data for the finding.', readOnly: true })
        .exactOptional(),
      fix: z
        .string()
        .meta({ description: 'Fix sugestion for the vulnerability and framework', readOnly: true })
        .exactOptional(),
      insertion_point: FindingInsertionPointSchema.exactOptional(),
      labels: z
        .array(z.string())
        .meta({ description: 'User labels for the finding.' })
        .exactOptional(),
      last_found: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Date time of the last time the vulnerability was found.',
          examples: ['2018-02-19T18:58:50.906015Z'],
          readOnly: true,
        })
        .exactOptional(),
      method: MethodSchema.exactOptional(),
      parameter: z
        .string()
        .meta({ description: 'Vulnerable paramenter.', readOnly: true })
        .exactOptional(),
      params: z
        .string()
        .meta({ description: 'Request parameters', readOnly: true })
        .exactOptional(),
      path: z.string().meta({ description: 'Finding path.', readOnly: true }).exactOptional(),
      reporter: ReporterSchema.exactOptional(),
      requests: RequestsSchema.exactOptional(),
      scans: z
        .array(z.string())
        .meta({ description: 'Scan ids where this finding was present.', readOnly: true })
        .exactOptional(),
      severity: FindingSeveritySchema.exactOptional(),
      state: FindingStateSchema.exactOptional(),
      target: TargetSimpleSchema.exactOptional(),
      url: z.string().meta({ description: 'Full finding URL', readOnly: true }).exactOptional(),
      value: z
        .string()
        .meta({ description: 'Value for parameter.', readOnly: true })
        .exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      issue_id: JiraIssueIdSchema.exactOptional(),
      selective_sync: JiraSelectiveSyncSchema.exactOptional(),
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      issue_id: JiraIssueIdSchema.exactOptional(),
      selective_sync: JiraSelectiveSyncSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      issue_id: JiraIssueIdSchema.exactOptional(),
      selective_sync: JiraSelectiveSyncSchema.exactOptional(),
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      issue_id: JiraIssueIdSchema.exactOptional(),
      selective_sync: JiraSelectiveSyncSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
  .output(z.array(ActivitySchema))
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
  .input(z.object({ target_id: IdSchema }))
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
  .input(z.object({ target_id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      allow_jira: JiraAllowJiraSchema.exactOptional(),
      auto_sync: JiraAutoSyncSchema.exactOptional(),
      issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
      priority_mapping: JiraPriorityMappingSchema.exactOptional(),
      project_id: JiraProjectIdSchema.exactOptional(),
      status_mapping: JiraStatusMappingSchema.exactOptional(),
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
    z.object({
      target_id: IdSchema,
      allow_jira: JiraAllowJiraSchema.exactOptional(),
      auto_sync: JiraAutoSyncSchema.exactOptional(),
      issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
      priority_mapping: JiraPriorityMappingSchema.exactOptional(),
      project_id: JiraProjectIdSchema.exactOptional(),
      status_mapping: JiraStatusMappingSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      allow_jira: JiraAllowJiraSchema.exactOptional(),
      auto_sync: JiraAutoSyncSchema.exactOptional(),
      issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
      priority_mapping: JiraPriorityMappingSchema.exactOptional(),
      project_id: JiraProjectIdSchema.exactOptional(),
      status_mapping: JiraStatusMappingSchema.exactOptional(),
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
    z.object({
      target_id: IdSchema,
      allow_jira: JiraAllowJiraSchema.exactOptional(),
      auto_sync: JiraAutoSyncSchema.exactOptional(),
      issue_type_id: JiraIssueTypeIdSchema.exactOptional(),
      priority_mapping: JiraPriorityMappingSchema.exactOptional(),
      project_id: JiraProjectIdSchema.exactOptional(),
      status_mapping: JiraStatusMappingSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      notify_finding_fixed: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of fixed findings.' })
        .exactOptional(),
      notify_high_findings: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of new high severity findings.' })
        .exactOptional(),
      notify_low_findings: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of new low severity findings.' })
        .exactOptional(),
      notify_medium_findings: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of new medium severity findings.' })
        .exactOptional(),
      notify_scan_completed: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of completed scans.' })
        .exactOptional(),
      notify_scan_started: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of started scans.' })
        .exactOptional(),
      webhook_url: z
        .string()
        .default('')
        .meta({ description: 'Slack notification webhook url.' })
        .exactOptional(),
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
    z.object({
      target_id: IdSchema,
      notify_finding_fixed: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of fixed findings.' })
        .exactOptional(),
      notify_high_findings: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of new high severity findings.' })
        .exactOptional(),
      notify_low_findings: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of new low severity findings.' })
        .exactOptional(),
      notify_medium_findings: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of new medium severity findings.' })
        .exactOptional(),
      notify_scan_completed: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of completed scans.' })
        .exactOptional(),
      notify_scan_started: z
        .boolean()
        .default(false)
        .meta({ description: 'Notify of started scans.' })
        .exactOptional(),
      webhook_url: z
        .string()
        .default('')
        .meta({ description: 'Slack notification webhook url.' })
        .exactOptional(),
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
    z.object({
      target_id: IdSchema,
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(KeySchema).meta({ description: 'API key objects' }).exactOptional(),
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
  .input(
    z.object({
      target_id: IdSchema,
      id: IdSchema.exactOptional(),
      key: TokenSchema.exactOptional(),
      name: NameSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdRiskTrend = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/risk_trend/',
    tags: ['Statistics'],
    summary: 'Risk trend graph data',
    successDescription: 'Risk trend plot data',
  })
  .input(z.object({ target_id: IdSchema }))
  .output(
    z.array(
      z.object({
        '0': z.iso.datetime({ offset: true }).meta({ description: 'Date time' }).exactOptional(),
        '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
      }),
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
    z.object({
      target_id: IdSchema,
      scan_profile: z
        .enum(['safe', 'normal', 'full', 'lightning'])
        .meta({ description: "Override the target's `scan_profile`.\n" })
        .exactOptional(),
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
    z.object({
      target_id: IdSchema,
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
      started: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.iso.date()),
        )
        .exactOptional(),
      status: ScanStatusSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(ScanSchema).meta({ description: 'Scan objects' }).exactOptional(),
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
  .input(z.object({ target_id: IdSchema }))
  .output(
    z
      .array(z.iso.date())
      .meta({
        description: 'Dates for which there are scans',
        examples: [['2017-06-12', '2017-06-22']],
      }),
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
    z.object({
      target_id: IdSchema,
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      date: z.iso.date(),
    }),
  )
  .output(z.object({ page: z.int().meta({ description: 'Page number' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansId = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/',
    tags: ['Scans'],
    summary: 'Retrieve scan',
    successDescription: 'Scan object',
  })
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReport = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the report type specified for the target',
    successDescription: 'Scan report PDF',
  })
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReportDefault = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/default/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the default report type',
    successDescription: 'Scan report PDF',
  })
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReportOwasp = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/owasp/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the OWASP report type',
    successDescription: 'Scan report PDF',
  })
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdScansIdReportPci = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/scans/{id}/report/pci/',
    tags: ['Scans'],
    summary: 'Scan report PDF, using the PCI report type',
    successDescription: 'Scan report PDF',
  })
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z
        .array(ScheduledSchema)
        .meta({ description: 'Scheduled scan objects' })
        .exactOptional(),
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
    z.object({
      target_id: IdSchema,
      date_time: ScanDateTimeSchema,
      recurrence: RecurrenceSchema.exactOptional(),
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
    z.object({
      target_id: IdSchema,
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      results: z
        .array(ScheduledSchema)
        .meta({ description: 'Scheduled scan objects' })
        .exactOptional(),
    }),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      date_time: ScanDateTimeSchema,
      recurrence: RecurrenceSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      date_time: ScanDateTimeSchema,
      recurrence: RecurrenceSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema }))
  .output(
    z.object({
      results: z
        .object({
          high: z
            .array(
              z.object({
                '0': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date time' })
                  .exactOptional(),
                '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
              }),
            )
            .exactOptional(),
          low: z
            .array(
              z.object({
                '0': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date time' })
                  .exactOptional(),
                '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
              }),
            )
            .exactOptional(),
          medium: z
            .array(
              z.object({
                '0': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date time' })
                  .exactOptional(),
                '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      step: z
        .float32()
        .meta({ description: '', examples: [86400] })
        .exactOptional(),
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
  .input(z.object({ target_id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      basic_auth: BasicAuthSchema.exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      cookies: CookiesSchema.exactOptional(),
      desc: DescSchema.exactOptional(),
      form_login: FormLoginSchema.exactOptional(),
      form_login_check_pattern: FormLoginCheckPatternSchema.exactOptional(),
      form_login_url: FormLoginUrlSchema.exactOptional(),
      has_basic_auth: HasBasicAuthSchema.exactOptional(),
      has_form_login: HasFormLoginSchema.exactOptional(),
      headers: HeadersSchema.exactOptional(),
      host: SiteHostSchema.exactOptional(),
      id: IdSchema.exactOptional(),
      name: NameSchema.exactOptional(),
      stack: StackSchema.exactOptional(),
      url: SiteUrlSchema.exactOptional(),
      verification_date: VerificationDateSchema.exactOptional(),
      verification_last_error: VerificationLastErrorSchema.exactOptional(),
      verification_method: VerificationMethodSchema.exactOptional(),
      verification_token: VerificationTokenSchema.exactOptional(),
      verified: VerifiedSchema.exactOptional(),
      whitelist: WhitelistSchema.exactOptional(),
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
    z.object({
      target_id: IdSchema,
      basic_auth: BasicAuthSchema.exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      cookies: CookiesSchema.exactOptional(),
      desc: DescSchema.exactOptional(),
      form_login: FormLoginSchema.exactOptional(),
      form_login_check_pattern: FormLoginCheckPatternSchema.exactOptional(),
      form_login_url: FormLoginUrlSchema.exactOptional(),
      has_basic_auth: HasBasicAuthSchema.exactOptional(),
      has_form_login: HasFormLoginSchema.exactOptional(),
      headers: HeadersSchema.exactOptional(),
      host: SiteHostSchema.exactOptional(),
      id: IdSchema.exactOptional(),
      name: NameSchema.exactOptional(),
      stack: StackSchema.exactOptional(),
      url: SiteUrlSchema.exactOptional(),
      verification_date: VerificationDateSchema.exactOptional(),
      verification_last_error: VerificationLastErrorSchema.exactOptional(),
      verification_method: VerificationMethodSchema.exactOptional(),
      verification_token: VerificationTokenSchema.exactOptional(),
      verified: VerifiedSchema.exactOptional(),
      whitelist: WhitelistSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, type: VerificationTypeSchema }))
  .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTargetsTargetIdTopVulns = os
  .route({
    method: 'GET',
    path: '/targets/{target_id}/top_vulns/',
    tags: ['Statistics'],
    summary: 'Top 5 vulnerabilities',
    successDescription: 'Top vulnerabilities plot data',
  })
  .input(z.object({ target_id: IdSchema }))
  .output(
    z.array(
      z.object({
        '0': z.string().meta({ description: 'Vulnerability name' }).exactOptional(),
        '1': z.string().meta({ description: 'Vulnerability count' }).exactOptional(),
      }),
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
  .input(z.object({ target_id: IdSchema }))
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(WebhookSchema).meta({ description: 'Webhook objects' }).exactOptional(),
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
    z.object({
      target_id: IdSchema,
      api_version: WebhookApiVersionSchema.exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      check_cert: WebhookCheckCertSchema.exactOptional(),
      created: ChangedSchema.exactOptional(),
      created_by: ChangedBySchema.exactOptional(),
      id: IdSchema.exactOptional(),
      name: NameSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      api_version: WebhookApiVersionSchema.exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      check_cert: WebhookCheckCertSchema.exactOptional(),
      created: ChangedSchema.exactOptional(),
      created_by: ChangedBySchema.exactOptional(),
      name: NameSchema.exactOptional(),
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
  .input(z.object({ target_id: IdSchema, id: IdSchema }))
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
    z.object({
      target_id: IdSchema,
      id: IdSchema,
      api_version: WebhookApiVersionSchema.exactOptional(),
      changed: ChangedSchema.exactOptional(),
      changed_by: ChangedBySchema.exactOptional(),
      check_cert: WebhookCheckCertSchema.exactOptional(),
      created: ChangedSchema.exactOptional(),
      created_by: ChangedBySchema.exactOptional(),
      name: NameSchema.exactOptional(),
      url: WebhookURLSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
