import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          pagination_count: Schema.optionalKey(PaginationCountSchema),
          results: Schema.optionalKey(
            Schema.Array(TargetSchema).annotate({ description: 'Target objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargets: t.procedure
    .input(Schema.toStandardSchemaV1(TargetSchema))
    .output(Schema.toStandardSchemaV1(TargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsActivate: t.procedure
    .input(Schema.toStandardSchemaV1(TargetIdsSchema))
    .output(Schema.toStandardSchemaV1(TargetIdsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllAverageFixTime: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.Struct({
              high: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Average fix time in seconds for high severity findings',
                  jsonSchemaExamples: [2],
                }),
              ),
              low: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Average fix time in seconds for low severity findings',
                  jsonSchemaExamples: [3],
                }),
              ),
              medium: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Average fix time in seconds for medium severity findings',
                  jsonSchemaExamples: [5],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '0': Schema.Struct({
            '0': Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('needing attention')),
            ).annotate({ description: 'needing attention' }),
            '1': Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of targets' }),
            ),
            '2': Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('needs_atention')),
            ).annotate({ description: 'needs_atention' }),
          }).annotate({
            description:
              'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          }),
          '1': Schema.Struct({
            '0': Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('no issues found')),
            ).annotate({ description: 'no issues found' }),
            '1': Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of targets' }),
            ),
            '2': Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('no_issues_found')),
            ).annotate({ description: 'no_issues_found' }),
          }).annotate({
            description:
              'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllNeedsAttentionTop: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            highs: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of high severity findings',
                jsonSchemaExamples: [3],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target id',
                jsonSchemaExamples: ['QJxMvgPebu0e'],
              }),
            ),
            lows: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of low severity findings',
                jsonSchemaExamples: [4],
              }),
            ),
            mediums: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of medium severity findings',
                jsonSchemaExamples: [8],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name', jsonSchemaExamples: ['Probely'] }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({
                description: "Target's site URL",
                jsonSchemaExamples: ['https://probely.com'],
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            '0': Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Date time' }),
            ),
            '1': Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllScans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
          started: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          status: Schema.optionalKey(ScanStatusSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(ScanSchema).annotate({ description: 'Scan objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllScheduledscansExpanded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.Array(ScheduledSchema).annotate({ description: 'Scheduled scan objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllSeverityTrend: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.Struct({
              high: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    '0': Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date time' }),
                    ),
                    '1': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                    ),
                  }),
                ),
              ),
              low: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    '0': Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date time' }),
                    ),
                    '1': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                    ),
                  }),
                ),
              ),
              medium: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    '0': Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date time' }),
                    ),
                    '1': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          step: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: '', jsonSchemaExamples: [86400] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllTopVulns: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            '0': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability name' })),
            '1': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability count' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsArchive: t.procedure
    .input(Schema.toStandardSchemaV1(TargetIdsSchema))
    .output(Schema.toStandardSchemaV1(TargetIdsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsArchived: t.procedure
    .input(Schema.toStandardSchemaV1(TargetIdsSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          pagination_count: Schema.optionalKey(PaginationCountSchema),
          results: Schema.optionalKey(
            Schema.Array(TargetSchema).annotate({ description: 'Target objects' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .output(Schema.toStandardSchemaV1(TargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          allowed_scan_profiles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(ScanProfileSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the scan profile.' }),
                ),
              }),
            ).annotate({ description: 'Valid scan profiles for the target.', readOnly: true }),
          ),
          assets: Schema.optionalKey(
            Schema.Array(AssetSchema).annotate({
              description: 'Secondary domains that should be scanned',
              readOnly: true,
            }),
          ),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          connected_target: Schema.optionalKey(ConnectedTargetSchema),
          enabled: Schema.optionalKey(EnabledSchema),
          environment: Schema.optionalKey(EnvironmentSchema),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
            }),
          ),
          name: Schema.optionalKey(NameSchema),
          report_type: Schema.optionalKey(ReportTypeSchema),
          scan_profile: Schema.optionalKey(ScanProfileSchema),
          site: Schema.optionalKey(SiteSchema),
          type: Schema.optionalKey(TargetTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: IdSchema,
          allowed_scan_profiles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(ScanProfileSchema),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Name of the scan profile.' }),
                ),
              }),
            ).annotate({ description: 'Valid scan profiles for the target.', readOnly: true }),
          ),
          assets: Schema.optionalKey(
            Schema.Array(AssetSchema).annotate({
              description: 'Secondary domains that should be scanned',
              readOnly: true,
            }),
          ),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          connected_target: Schema.optionalKey(ConnectedTargetSchema),
          enabled: Schema.optionalKey(EnabledSchema),
          environment: Schema.optionalKey(EnvironmentSchema),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
            }),
          ),
          name: Schema.optionalKey(NameSchema),
          report_type: Schema.optionalKey(ReportTypeSchema),
          scan_profile: Schema.optionalKey(ScanProfileSchema),
          site: Schema.optionalKey(SiteSchema),
          type: Schema.optionalKey(TargetTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(AssetSchema).annotate({ description: 'Asset objects.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          cookies: Schema.optionalKey(CookiesSchema),
          desc: Schema.optionalKey(DescSchema),
          headers: Schema.optionalKey(HeadersSchema),
          host: Schema.optionalKey(HostSchema),
          id: Schema.optionalKey(IdSchema),
          include: Schema.optionalKey(IncludeSchema),
          name: Schema.optionalKey(NameSchema),
          stack: Schema.optionalKey(StackSchema),
          verification_date: Schema.optionalKey(VerificationDateSchema),
          verification_last_error: Schema.optionalKey(VerificationLastErrorSchema),
          verification_method: Schema.optionalKey(VerificationMethodSchema),
          verification_token: Schema.optionalKey(VerificationTokenSchema),
          verified: Schema.optionalKey(VerifiedSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAssetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdAssetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          cookies: Schema.optionalKey(CookiesSchema),
          desc: Schema.optionalKey(DescSchema),
          headers: Schema.optionalKey(HeadersSchema),
          host: Schema.optionalKey(HostSchema),
          include: Schema.optionalKey(IncludeSchema),
          name: Schema.optionalKey(NameSchema),
          stack: Schema.optionalKey(StackSchema),
          verification_date: Schema.optionalKey(VerificationDateSchema),
          verification_last_error: Schema.optionalKey(VerificationLastErrorSchema),
          verification_method: Schema.optionalKey(VerificationMethodSchema),
          verification_token: Schema.optionalKey(VerificationTokenSchema),
          verified: Schema.optionalKey(VerifiedSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdAssetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdAssetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          cookies: Schema.optionalKey(CookiesSchema),
          desc: Schema.optionalKey(DescSchema),
          headers: Schema.optionalKey(HeadersSchema),
          host: Schema.optionalKey(HostSchema),
          include: Schema.optionalKey(IncludeSchema),
          name: Schema.optionalKey(NameSchema),
          stack: Schema.optionalKey(StackSchema),
          verification_date: Schema.optionalKey(VerificationDateSchema),
          verification_last_error: Schema.optionalKey(VerificationLastErrorSchema),
          verification_method: Schema.optionalKey(VerificationMethodSchema),
          verification_token: Schema.optionalKey(VerificationTokenSchema),
          verified: Schema.optionalKey(VerifiedSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdAssetsIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ target_id: IdSchema, id: IdSchema, type: VerificationTypeSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAverageFixTime: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.Struct({
              high: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Average fix time in seconds for high severity findings',
                  jsonSchemaExamples: [2],
                }),
              ),
              low: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Average fix time in seconds for low severity findings',
                  jsonSchemaExamples: [3],
                }),
              ),
              medium: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Average fix time in seconds for medium severity findings',
                  jsonSchemaExamples: [5],
                }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(EventSchema).annotate({ description: 'Event objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdEventsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          scan: Schema.optionalKey(Schema.Array(Schema.String)),
          severity: Schema.optionalKey(FindingSeveritySchema),
          state: Schema.optionalKey(FindingStateSchema),
          assignee: Schema.optionalKey(Schema.Array(Schema.String)),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(FindingSchema).annotate({ description: 'Finding objects.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsBulkReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          ids: Schema.Array(Schema.String).annotate({ description: 'Array of finding ids' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsBulkRetest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ target_id: IdSchema, body: FindingBulkRetestSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsBulkUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ target_id: IdSchema, body: FindingBulkUpdateSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, token: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(FindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          assignee: Schema.optionalKey(AssigneeSchema),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'User comment left on the finding.' }),
          ),
          cvss_score: Schema.optionalKey(FindingCVSSScoreSchema),
          cvss_vector: Schema.optionalKey(FindingCVSSVectorSchema),
          definition: Schema.optionalKey(DefinitionSchema),
          evidence: Schema.optionalKey(
            Schema.String.annotate({ description: 'Evidence for the finding.', readOnly: true }),
          ),
          extra: Schema.optionalKey(
            Schema.String.annotate({ description: 'Extra data for the finding.', readOnly: true }),
          ),
          fix: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fix sugestion for the vulnerability and framework',
              readOnly: true,
            }),
          ),
          insertion_point: Schema.optionalKey(FindingInsertionPointSchema),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'User labels for the finding.' }),
          ),
          last_found: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Date time of the last time the vulnerability was found.',
              jsonSchemaExamples: ['2018-02-19T18:58:50.906015Z'],
              readOnly: true,
            }),
          ),
          method: Schema.optionalKey(MethodSchema),
          parameter: Schema.optionalKey(
            Schema.String.annotate({ description: 'Vulnerable paramenter.', readOnly: true }),
          ),
          params: Schema.optionalKey(
            Schema.String.annotate({ description: 'Request parameters', readOnly: true }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'Finding path.', readOnly: true }),
          ),
          reporter: Schema.optionalKey(ReporterSchema),
          requests: Schema.optionalKey(RequestsSchema),
          scans: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Scan ids where this finding was present.',
              readOnly: true,
            }),
          ),
          severity: Schema.optionalKey(FindingSeveritySchema),
          state: Schema.optionalKey(FindingStateSchema),
          target: Schema.optionalKey(TargetSimpleSchema),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full finding URL', readOnly: true }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Value for parameter.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          assignee: Schema.optionalKey(AssigneeSchema),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'User comment left on the finding.' }),
          ),
          cvss_score: Schema.optionalKey(FindingCVSSScoreSchema),
          cvss_vector: Schema.optionalKey(FindingCVSSVectorSchema),
          definition: Schema.optionalKey(DefinitionSchema),
          evidence: Schema.optionalKey(
            Schema.String.annotate({ description: 'Evidence for the finding.', readOnly: true }),
          ),
          extra: Schema.optionalKey(
            Schema.String.annotate({ description: 'Extra data for the finding.', readOnly: true }),
          ),
          fix: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fix sugestion for the vulnerability and framework',
              readOnly: true,
            }),
          ),
          insertion_point: Schema.optionalKey(FindingInsertionPointSchema),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'User labels for the finding.' }),
          ),
          last_found: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Date time of the last time the vulnerability was found.',
              jsonSchemaExamples: ['2018-02-19T18:58:50.906015Z'],
              readOnly: true,
            }),
          ),
          method: Schema.optionalKey(MethodSchema),
          parameter: Schema.optionalKey(
            Schema.String.annotate({ description: 'Vulnerable paramenter.', readOnly: true }),
          ),
          params: Schema.optionalKey(
            Schema.String.annotate({ description: 'Request parameters', readOnly: true }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'Finding path.', readOnly: true }),
          ),
          reporter: Schema.optionalKey(ReporterSchema),
          requests: Schema.optionalKey(RequestsSchema),
          scans: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Scan ids where this finding was present.',
              readOnly: true,
            }),
          ),
          severity: Schema.optionalKey(FindingSeveritySchema),
          state: Schema.optionalKey(FindingStateSchema),
          target: Schema.optionalKey(TargetSimpleSchema),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full finding URL', readOnly: true }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Value for parameter.', readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(JiraFindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          issue_id: Schema.optionalKey(JiraIssueIdSchema),
          selective_sync: Schema.optionalKey(JiraSelectiveSyncSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraFindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          issue_id: Schema.optionalKey(JiraIssueIdSchema),
          selective_sync: Schema.optionalKey(JiraSelectiveSyncSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraFindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(JiraFindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          issue_id: Schema.optionalKey(JiraIssueIdSchema),
          selective_sync: Schema.optionalKey(JiraSelectiveSyncSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraFindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          issue_id: Schema.optionalKey(JiraIssueIdSchema),
          selective_sync: Schema.optionalKey(JiraSelectiveSyncSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraFindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdLog: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsIdRetest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(ScanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(IntegrationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsJiraCloud: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(JiraScopeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsJiraCloud: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          allow_jira: Schema.optionalKey(JiraAllowJiraSchema),
          auto_sync: Schema.optionalKey(JiraAutoSyncSchema),
          issue_type_id: Schema.optionalKey(JiraIssueTypeIdSchema),
          priority_mapping: Schema.optionalKey(JiraPriorityMappingSchema),
          project_id: Schema.optionalKey(JiraProjectIdSchema),
          status_mapping: Schema.optionalKey(JiraStatusMappingSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsJiraCloud: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          allow_jira: Schema.optionalKey(JiraAllowJiraSchema),
          auto_sync: Schema.optionalKey(JiraAutoSyncSchema),
          issue_type_id: Schema.optionalKey(JiraIssueTypeIdSchema),
          priority_mapping: Schema.optionalKey(JiraPriorityMappingSchema),
          project_id: Schema.optionalKey(JiraProjectIdSchema),
          status_mapping: Schema.optionalKey(JiraStatusMappingSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsJiraServer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(JiraScopeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsJiraServer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          allow_jira: Schema.optionalKey(JiraAllowJiraSchema),
          auto_sync: Schema.optionalKey(JiraAutoSyncSchema),
          issue_type_id: Schema.optionalKey(JiraIssueTypeIdSchema),
          priority_mapping: Schema.optionalKey(JiraPriorityMappingSchema),
          project_id: Schema.optionalKey(JiraProjectIdSchema),
          status_mapping: Schema.optionalKey(JiraStatusMappingSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsJiraServer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          allow_jira: Schema.optionalKey(JiraAllowJiraSchema),
          auto_sync: Schema.optionalKey(JiraAutoSyncSchema),
          issue_type_id: Schema.optionalKey(JiraIssueTypeIdSchema),
          priority_mapping: Schema.optionalKey(JiraPriorityMappingSchema),
          project_id: Schema.optionalKey(JiraProjectIdSchema),
          status_mapping: Schema.optionalKey(JiraStatusMappingSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JiraScopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsSlack: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(SlackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsSlack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          notify_finding_fixed: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of fixed findings.' }),
          notify_high_findings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of new high severity findings.' }),
          notify_low_findings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of new low severity findings.' }),
          notify_medium_findings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of new medium severity findings.' }),
          notify_scan_completed: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of completed scans.' }),
          notify_scan_started: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of started scans.' }),
          webhook_url: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Slack notification webhook url.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SlackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsSlack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          notify_finding_fixed: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of fixed findings.' }),
          notify_high_findings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of new high severity findings.' }),
          notify_low_findings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of new low severity findings.' }),
          notify_medium_findings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of new medium severity findings.' }),
          notify_scan_completed: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of completed scans.' }),
          notify_scan_started: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Notify of started scans.' }),
          webhook_url: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Slack notification webhook url.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SlackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(KeySchema).annotate({ description: 'API key objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: Schema.optionalKey(IdSchema),
          key: Schema.optionalKey(TokenSchema),
          name: Schema.optionalKey(NameSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdKeysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(APIKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdKeysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdRiskTrend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            '0': Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Date time' }),
            ),
            '1': Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScanNow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          scan_profile: Schema.optionalKey(
            Schema.Literals(['safe', 'normal', 'full', 'lightning']).annotate({
              description: "Override the target's `scan_profile`.\n",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
          started: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          status: Schema.optionalKey(ScanStatusSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(ScanSchema).annotate({ description: 'Scan objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansDates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({
          description: 'Dates for which there are scans',
          jsonSchemaExamples: [['2017-06-12', '2017-06-22']],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansRetrievePage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Page number' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(ScanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScansIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(ScanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportOwasp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportPci: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(ScheduledSchema).annotate({ description: 'Scheduled scan objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScheduledscans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          date_time: ScanDateTimeSchema,
          recurrence: Schema.optionalKey(RecurrenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduledSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscansExpanded: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.Array(ScheduledSchema).annotate({ description: 'Scheduled scan objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(ScheduledSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdScheduledscansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          date_time: ScanDateTimeSchema,
          recurrence: Schema.optionalKey(RecurrenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduledSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdScheduledscansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdScheduledscansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          date_time: ScanDateTimeSchema,
          recurrence: Schema.optionalKey(RecurrenceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduledSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdSeverityTrend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.Struct({
              high: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    '0': Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date time' }),
                    ),
                    '1': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                    ),
                  }),
                ),
              ),
              low: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    '0': Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date time' }),
                    ),
                    '1': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                    ),
                  }),
                ),
              ),
              medium: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    '0': Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date time' }),
                    ),
                    '1': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'Risk score' }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          step: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: '', jsonSchemaExamples: [86400] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdSite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdSite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          basic_auth: Schema.optionalKey(BasicAuthSchema),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          cookies: Schema.optionalKey(CookiesSchema),
          desc: Schema.optionalKey(DescSchema),
          form_login: Schema.optionalKey(FormLoginSchema),
          form_login_check_pattern: Schema.optionalKey(FormLoginCheckPatternSchema),
          form_login_url: Schema.optionalKey(FormLoginUrlSchema),
          has_basic_auth: Schema.optionalKey(HasBasicAuthSchema),
          has_form_login: Schema.optionalKey(HasFormLoginSchema),
          headers: Schema.optionalKey(HeadersSchema),
          host: Schema.optionalKey(SiteHostSchema),
          id: Schema.optionalKey(IdSchema),
          name: Schema.optionalKey(NameSchema),
          stack: Schema.optionalKey(StackSchema),
          url: Schema.optionalKey(SiteUrlSchema),
          verification_date: Schema.optionalKey(VerificationDateSchema),
          verification_last_error: Schema.optionalKey(VerificationLastErrorSchema),
          verification_method: Schema.optionalKey(VerificationMethodSchema),
          verification_token: Schema.optionalKey(VerificationTokenSchema),
          verified: Schema.optionalKey(VerifiedSchema),
          whitelist: Schema.optionalKey(WhitelistSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdSite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          basic_auth: Schema.optionalKey(BasicAuthSchema),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          cookies: Schema.optionalKey(CookiesSchema),
          desc: Schema.optionalKey(DescSchema),
          form_login: Schema.optionalKey(FormLoginSchema),
          form_login_check_pattern: Schema.optionalKey(FormLoginCheckPatternSchema),
          form_login_url: Schema.optionalKey(FormLoginUrlSchema),
          has_basic_auth: Schema.optionalKey(HasBasicAuthSchema),
          has_form_login: Schema.optionalKey(HasFormLoginSchema),
          headers: Schema.optionalKey(HeadersSchema),
          host: Schema.optionalKey(SiteHostSchema),
          id: Schema.optionalKey(IdSchema),
          name: Schema.optionalKey(NameSchema),
          stack: Schema.optionalKey(StackSchema),
          url: Schema.optionalKey(SiteUrlSchema),
          verification_date: Schema.optionalKey(VerificationDateSchema),
          verification_last_error: Schema.optionalKey(VerificationLastErrorSchema),
          verification_method: Schema.optionalKey(VerificationMethodSchema),
          verification_token: Schema.optionalKey(VerificationTokenSchema),
          verified: Schema.optionalKey(VerifiedSchema),
          whitelist: Schema.optionalKey(WhitelistSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SiteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdSiteVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ target_id: IdSchema, type: VerificationTypeSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdTopVulns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            '0': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability name' })),
            '1': Schema.optionalKey(Schema.String.annotate({ description: 'Vulnerability count' })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(WebhookSchema).annotate({ description: 'Webhook objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          api_version: Schema.optionalKey(WebhookApiVersionSchema),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          check_cert: Schema.optionalKey(WebhookCheckCertSchema),
          created: Schema.optionalKey(ChangedSchema),
          created_by: Schema.optionalKey(ChangedBySchema),
          id: Schema.optionalKey(IdSchema),
          name: Schema.optionalKey(NameSchema),
          url: WebhookURLSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          api_version: Schema.optionalKey(WebhookApiVersionSchema),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          check_cert: Schema.optionalKey(WebhookCheckCertSchema),
          created: Schema.optionalKey(ChangedSchema),
          created_by: Schema.optionalKey(ChangedBySchema),
          name: Schema.optionalKey(NameSchema),
          url: WebhookURLSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target_id: IdSchema, id: IdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target_id: IdSchema,
          id: IdSchema,
          api_version: Schema.optionalKey(WebhookApiVersionSchema),
          changed: Schema.optionalKey(ChangedSchema),
          changed_by: Schema.optionalKey(ChangedBySchema),
          check_cert: Schema.optionalKey(WebhookCheckCertSchema),
          created: Schema.optionalKey(ChangedSchema),
          created_by: Schema.optionalKey(ChangedBySchema),
          name: Schema.optionalKey(NameSchema),
          url: WebhookURLSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
