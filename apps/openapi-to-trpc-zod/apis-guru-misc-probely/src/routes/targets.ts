import { initTRPC, TRPCError } from '@trpc/server'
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
  FindingBulkRetestSchema,
  FindingBulkUpdateSchema,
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

const t = initTRPC.create()

export const targetsRouter = t.router({
  getTargets: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargets: t.procedure
    .input(TargetSchema)
    .output(TargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsActivate: t.procedure
    .input(TargetIdsSchema)
    .output(TargetIdsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllAverageFixTime: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllNeedsAttentionPie: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllNeedsAttentionTop: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllRiskTrend: t.procedure
    .output(
      z.array(
        z.object({
          '0': z.iso.datetime({ offset: true }).meta({ description: 'Date time' }).exactOptional(),
          '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllScans: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
        started: z.array(z.iso.date()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllScheduledscansExpanded: t.procedure
    .input(z.object({ length: z.int().default(10).exactOptional() }))
    .output(
      z.object({
        results: z
          .array(ScheduledSchema)
          .meta({ description: 'Scheduled scan objects' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllSeverityTrend: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllTopVulns: t.procedure
    .output(
      z.array(
        z.object({
          '0': z.string().meta({ description: 'Vulnerability name' }).exactOptional(),
          '1': z.string().meta({ description: 'Vulnerability count' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsArchive: t.procedure
    .input(TargetIdsSchema)
    .output(TargetIdsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsArchived: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsId: t.procedure
    .input(z.object({ id: IdSchema }))
    .output(TargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsId: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTargetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAssets: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAssetsId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdAssetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdAssetsId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdAssetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdAssetsIdVerify: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema, type: VerificationTypeSchema }))
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAverageFixTime: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdEvents: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdEventsId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindings: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        scan: z.array(z.string()).exactOptional(),
        severity: FindingSeveritySchema.exactOptional(),
        state: FindingStateSchema.exactOptional(),
        assignee: z.array(z.string()).exactOptional(),
        label: z.array(z.string()).exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsBulkReport: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        ids: z.array(z.string()).meta({ description: 'Array of finding ids' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsBulkRetest: t.procedure
    .input(z.object({ target_id: IdSchema, body: FindingBulkRetestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsBulkUpdate: t.procedure
    .input(z.object({ target_id: IdSchema, body: FindingBulkUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsReport: t.procedure
    .input(z.object({ target_id: IdSchema, token: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(FindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsId: t.procedure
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
          .meta({
            description: 'Fix sugestion for the vulnerability and framework',
            readOnly: true,
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsId: t.procedure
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
          .meta({
            description: 'Fix sugestion for the vulnerability and framework',
            readOnly: true,
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(JiraFindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: JiraIssueIdSchema.exactOptional(),
        selective_sync: JiraSelectiveSyncSchema.exactOptional(),
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: JiraIssueIdSchema.exactOptional(),
        selective_sync: JiraSelectiveSyncSchema.exactOptional(),
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(JiraFindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: JiraIssueIdSchema.exactOptional(),
        selective_sync: JiraSelectiveSyncSchema.exactOptional(),
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: JiraIssueIdSchema.exactOptional(),
        selective_sync: JiraSelectiveSyncSchema.exactOptional(),
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdLog: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(z.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsIdRetest: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrations: t.procedure
    .input(z.object({ target_id: IdSchema }))
    .output(IntegrationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsJiraCloud: t.procedure
    .input(z.object({ target_id: IdSchema }))
    .output(JiraScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsJiraCloud: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsJiraCloud: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsJiraServer: t.procedure
    .input(z.object({ target_id: IdSchema }))
    .output(JiraScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsJiraServer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsJiraServer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsSlack: t.procedure
    .input(z.object({ target_id: IdSchema }))
    .output(SlackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsSlack: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsSlack: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdKeys: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdKeys: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema.exactOptional(),
        key: TokenSchema.exactOptional(),
        name: NameSchema.exactOptional(),
      }),
    )
    .output(APIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdKeysId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(APIKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdKeysId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdRiskTrend: t.procedure
    .input(z.object({ target_id: IdSchema }))
    .output(
      z.array(
        z.object({
          '0': z.iso.datetime({ offset: true }).meta({ description: 'Date time' }).exactOptional(),
          '1': z.int().meta({ description: 'Risk score' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScanNow: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScans: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
        started: z.array(z.iso.date()).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansDates: t.procedure
    .input(z.object({ target_id: IdSchema }))
    .output(
      z
        .array(z.iso.date())
        .meta({
          description: 'Dates for which there are scans',
          examples: [['2017-06-12', '2017-06-22']],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansRetrievePage: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        length: z.int().default(10).exactOptional(),
        date: z.iso.date(),
      }),
    )
    .output(z.object({ page: z.int().meta({ description: 'Page number' }).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScansIdCancel: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdEndpoints: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReport: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportDefault: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportOwasp: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportPci: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscans: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScheduledscans: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        date_time: ScanDateTimeSchema,
        recurrence: RecurrenceSchema.exactOptional(),
      }),
    )
    .output(ScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscansExpanded: t.procedure
    .input(z.object({ target_id: IdSchema, length: z.int().default(10).exactOptional() }))
    .output(
      z.object({
        results: z
          .array(ScheduledSchema)
          .meta({ description: 'Scheduled scan objects' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscansId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScheduledSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdScheduledscansId: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        recurrence: RecurrenceSchema.exactOptional(),
      }),
    )
    .output(ScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdScheduledscansId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdScheduledscansId: t.procedure
    .input(
      z.object({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        recurrence: RecurrenceSchema.exactOptional(),
      }),
    )
    .output(ScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdSeverityTrend: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdSite: t.procedure
    .input(z.object({ target_id: IdSchema }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdSite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdSite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdSiteVerify: t.procedure
    .input(z.object({ target_id: IdSchema, type: VerificationTypeSchema }))
    .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdTopVulns: t.procedure
    .input(z.object({ target_id: IdSchema }))
    .output(
      z.array(
        z.object({
          '0': z.string().meta({ description: 'Vulnerability name' }).exactOptional(),
          '1': z.string().meta({ description: 'Vulnerability count' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdWebhooks: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdWebhooks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdWebhooksId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdWebhooksId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdWebhooksId: t.procedure
    .input(z.object({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdWebhooksId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
