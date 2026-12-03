import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthenticationSchema,
  EmptySchema,
  FindingSchema,
  ListCrawledUrlsResponseSchema,
  ListFindingTypeStatsResponseSchema,
  ListFindingsResponseSchema,
  ListScanConfigsResponseSchema,
  ListScanRunsResponseSchema,
  ScanConfigSchema,
  ScanRunSchema,
  ScheduleSchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          authentication: Schema.optionalKey(
            AuthenticationSchema.annotate({
              description:
                'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
            }),
          ),
          blacklistPatterns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The user provided display name of the ScanConfig.',
            }),
          ),
          exportToSecurityCommandCenter: Schema.optionalKey(
            Schema.Literals([
              'EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED',
              'ENABLED',
              'DISABLED',
            ]).annotate({
              description:
                'Controls export of scan configurations and results to Security Command Center.',
            }),
          ),
          ignoreHttpStatusErrors: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to keep scanning even if most requests return HTTP error codes.',
            }),
          ),
          latestRun: Schema.optionalKey(
            ScanRunSchema.annotate({ description: 'Latest ScanRun if available.' }),
          ),
          managedScan: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the scan config is managed by Web Security Scanner, output only.',
            }),
          ),
          maxQps: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
            }),
          ),
          riskLevel: Schema.optionalKey(
            Schema.Literals(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW']).annotate({
              description: 'The risk level selected for the scan',
            }),
          ),
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({ description: 'The schedule of the ScanConfig.' }),
          ),
          startingUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Required. The starting URLs from which the scanner finds site pages.',
            }),
          ),
          staticIpScan: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
            }),
          ),
          targetPlatforms: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'TARGET_PLATFORM_UNSPECIFIED',
                'APP_ENGINE',
                'COMPUTE',
                'CLOUD_RUN',
                'CLOUD_FUNCTIONS',
              ]),
            ).annotate({
              description:
                'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
            }),
          ),
          userAgent: Schema.optionalKey(
            Schema.Literals([
              'USER_AGENT_UNSPECIFIED',
              'CHROME_LINUX',
              'CHROME_ANDROID',
              'SAFARI_IPHONE',
            ]).annotate({ description: 'The user agent used during scanning.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScanConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScanRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScanRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentCrawledUrls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCrawledUrlsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentFindingTypeStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFindingTypeStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentFindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFindingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentScanConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScanConfigsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentScanConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          authentication: Schema.optionalKey(
            AuthenticationSchema.annotate({
              description:
                'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
            }),
          ),
          blacklistPatterns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The user provided display name of the ScanConfig.',
            }),
          ),
          exportToSecurityCommandCenter: Schema.optionalKey(
            Schema.Literals([
              'EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED',
              'ENABLED',
              'DISABLED',
            ]).annotate({
              description:
                'Controls export of scan configurations and results to Security Command Center.',
            }),
          ),
          ignoreHttpStatusErrors: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to keep scanning even if most requests return HTTP error codes.',
            }),
          ),
          latestRun: Schema.optionalKey(
            ScanRunSchema.annotate({ description: 'Latest ScanRun if available.' }),
          ),
          managedScan: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the scan config is managed by Web Security Scanner, output only.',
            }),
          ),
          maxQps: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
            }),
          ),
          riskLevel: Schema.optionalKey(
            Schema.Literals(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW']).annotate({
              description: 'The risk level selected for the scan',
            }),
          ),
          schedule: Schema.optionalKey(
            ScheduleSchema.annotate({ description: 'The schedule of the ScanConfig.' }),
          ),
          startingUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Required. The starting URLs from which the scanner finds site pages.',
            }),
          ),
          staticIpScan: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
            }),
          ),
          targetPlatforms: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'TARGET_PLATFORM_UNSPECIFIED',
                'APP_ENGINE',
                'COMPUTE',
                'CLOUD_RUN',
                'CLOUD_FUNCTIONS',
              ]),
            ).annotate({
              description:
                'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
            }),
          ),
          userAgent: Schema.optionalKey(
            Schema.Literals([
              'USER_AGENT_UNSPECIFIED',
              'CHROME_LINUX',
              'CHROME_ANDROID',
              'SAFARI_IPHONE',
            ]).annotate({ description: 'The user agent used during scanning.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScanConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentScanRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScanRunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
