import { initTRPC, TRPCError } from '@trpc/server'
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
      v.object({
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllNeedsAttentionPie: t.procedure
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
              '2': v.pipe(
                v.optional(v.string(), 'needs_atention'),
                v.description('needs_atention'),
              ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllNeedsAttentionTop: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllRiskTrend: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllScans: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
        started: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllScheduledscansExpanded: t.procedure
    .input(v.object({ length: v.optional(v.pipe(v.number(), v.integer()), 10) }))
    .output(
      v.partial(
        v.object({
          results: v.pipe(v.array(ScheduledSchema), v.description('Scheduled scan objects')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllSeverityTrend: t.procedure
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
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(''),
            v.metadata({ examples: [86400] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllTopVulns: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsId: t.procedure
    .input(v.object({ id: IdSchema }))
    .output(TargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsId: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTargetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAssets: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAssetsId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdAssetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdAssetsId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdAssetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdAssetsIdVerify: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema, type: VerificationTypeSchema }))
    .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAverageFixTime: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdEvents: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdEventsId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindings: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        scan: v.optional(v.array(v.string())),
        severity: v.optional(FindingSeveritySchema),
        state: v.optional(FindingStateSchema),
        assignee: v.optional(v.array(v.string())),
        label: v.optional(v.array(v.string())),
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsBulkReport: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        ids: v.pipe(v.array(v.string()), v.description('Array of finding ids')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsBulkRetest: t.procedure
    .input(v.object({ target_id: IdSchema, body: FindingBulkRetestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsBulkUpdate: t.procedure
    .input(v.object({ target_id: IdSchema, body: FindingBulkUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsReport: t.procedure
    .input(v.object({ target_id: IdSchema, token: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(FindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsId: t.procedure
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
          v.pipe(
            v.string(),
            v.description('Vulnerable paramenter.'),
            v.metadata({ readOnly: true }),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsId: t.procedure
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
          v.pipe(
            v.string(),
            v.description('Vulnerable paramenter.'),
            v.metadata({ readOnly: true }),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(JiraFindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: v.optional(JiraIssueIdSchema),
        selective_sync: v.optional(JiraSelectiveSyncSchema),
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: v.optional(JiraIssueIdSchema),
        selective_sync: v.optional(JiraSelectiveSyncSchema),
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(JiraFindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: v.optional(JiraIssueIdSchema),
        selective_sync: v.optional(JiraSelectiveSyncSchema),
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        id: IdSchema,
        issue_id: v.optional(JiraIssueIdSchema),
        selective_sync: v.optional(JiraSelectiveSyncSchema),
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdLog: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(v.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsIdRetest: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrations: t.procedure
    .input(v.object({ target_id: IdSchema }))
    .output(IntegrationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsJiraCloud: t.procedure
    .input(v.object({ target_id: IdSchema }))
    .output(JiraScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsJiraCloud: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsJiraCloud: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsJiraServer: t.procedure
    .input(v.object({ target_id: IdSchema }))
    .output(JiraScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsJiraServer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsJiraServer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsSlack: t.procedure
    .input(v.object({ target_id: IdSchema }))
    .output(SlackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsSlack: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        notify_finding_fixed: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of fixed findings.'),
        ),
        notify_high_findings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new high severity findings.'),
        ),
        notify_low_findings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new low severity findings.'),
        ),
        notify_medium_findings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new medium severity findings.'),
        ),
        notify_scan_completed: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of completed scans.'),
        ),
        notify_scan_started: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of started scans.'),
        ),
        webhook_url: v.pipe(
          v.optional(v.string(), ''),
          v.description('Slack notification webhook url.'),
        ),
      }),
    )
    .output(SlackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsSlack: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        notify_finding_fixed: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of fixed findings.'),
        ),
        notify_high_findings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new high severity findings.'),
        ),
        notify_low_findings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new low severity findings.'),
        ),
        notify_medium_findings: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of new medium severity findings.'),
        ),
        notify_scan_completed: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of completed scans.'),
        ),
        notify_scan_started: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Notify of started scans.'),
        ),
        webhook_url: v.pipe(
          v.optional(v.string(), ''),
          v.description('Slack notification webhook url.'),
        ),
      }),
    )
    .output(SlackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdKeys: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdKeys: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        id: v.optional(IdSchema),
        key: v.optional(TokenSchema),
        name: v.optional(NameSchema),
      }),
    )
    .output(APIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdKeysId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(APIKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdKeysId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdRiskTrend: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScanNow: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScans: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
        started: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansDates: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansRetrievePage: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScansIdCancel: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdEndpoints: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReport: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportDefault: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportOwasp: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportPci: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscans: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScheduledscans: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        date_time: ScanDateTimeSchema,
        recurrence: v.optional(RecurrenceSchema),
      }),
    )
    .output(ScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscansExpanded: t.procedure
    .input(
      v.object({ target_id: IdSchema, length: v.optional(v.pipe(v.number(), v.integer()), 10) }),
    )
    .output(
      v.partial(
        v.object({
          results: v.pipe(v.array(ScheduledSchema), v.description('Scheduled scan objects')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscansId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(ScheduledSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdScheduledscansId: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        recurrence: v.optional(RecurrenceSchema),
      }),
    )
    .output(ScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdScheduledscansId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdScheduledscansId: t.procedure
    .input(
      v.object({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        recurrence: v.optional(RecurrenceSchema),
      }),
    )
    .output(ScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdSeverityTrend: t.procedure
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
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(''),
            v.metadata({ examples: [86400] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdSite: t.procedure
    .input(v.object({ target_id: IdSchema }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdSite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdSite: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdSiteVerify: t.procedure
    .input(v.object({ target_id: IdSchema, type: VerificationTypeSchema }))
    .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdTopVulns: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdWebhooks: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdWebhooks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdWebhooksId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdWebhooksId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdWebhooksId: t.procedure
    .input(v.object({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdWebhooksId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
