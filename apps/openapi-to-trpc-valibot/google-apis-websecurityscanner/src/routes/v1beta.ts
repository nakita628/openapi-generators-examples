import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(FindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        authentication: v.optional(
          v.pipe(
            AuthenticationSchema,
            v.description(
              'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
            ),
          ),
        ),
        blacklistPatterns: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The user provided display name of the ScanConfig.'),
          ),
        ),
        exportToSecurityCommandCenter: v.optional(
          v.pipe(
            v.picklist(['EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED', 'ENABLED', 'DISABLED']),
            v.description(
              'Controls export of scan configurations and results to Security Command Center.',
            ),
          ),
        ),
        ignoreHttpStatusErrors: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to keep scanning even if most requests return HTTP error codes.',
            ),
          ),
        ),
        latestRun: v.optional(v.pipe(ScanRunSchema, v.description('Latest ScanRun if available.'))),
        managedScan: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the scan config is managed by Web Security Scanner, output only.',
            ),
          ),
        ),
        maxQps: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
            ),
          ),
        ),
        riskLevel: v.optional(
          v.pipe(
            v.picklist(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW']),
            v.description('The risk level selected for the scan'),
          ),
        ),
        schedule: v.optional(
          v.pipe(ScheduleSchema, v.description('The schedule of the ScanConfig.')),
        ),
        startingUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Required. The starting URLs from which the scanner finds site pages.'),
          ),
        ),
        staticIpScan: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
            ),
          ),
        ),
        targetPlatforms: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'TARGET_PLATFORM_UNSPECIFIED',
                'APP_ENGINE',
                'COMPUTE',
                'CLOUD_RUN',
                'CLOUD_FUNCTIONS',
              ]),
            ),
            v.description(
              'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
            ),
          ),
        ),
        userAgent: v.optional(
          v.pipe(
            v.picklist([
              'USER_AGENT_UNSPECIFIED',
              'CHROME_LINUX',
              'CHROME_ANDROID',
              'SAFARI_IPHONE',
            ]),
            v.description('The user agent used during scanning.'),
          ),
        ),
      }),
    )
    .output(ScanConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStart: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(ScanRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStop: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(ScanRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentCrawledUrls: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCrawledUrlsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentFindingTypeStats: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(ListFindingTypeStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentFindings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListFindingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentScanConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListScanConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentScanConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        authentication: v.optional(
          v.pipe(
            AuthenticationSchema,
            v.description(
              'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
            ),
          ),
        ),
        blacklistPatterns: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The user provided display name of the ScanConfig.'),
          ),
        ),
        exportToSecurityCommandCenter: v.optional(
          v.pipe(
            v.picklist(['EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED', 'ENABLED', 'DISABLED']),
            v.description(
              'Controls export of scan configurations and results to Security Command Center.',
            ),
          ),
        ),
        ignoreHttpStatusErrors: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to keep scanning even if most requests return HTTP error codes.',
            ),
          ),
        ),
        latestRun: v.optional(v.pipe(ScanRunSchema, v.description('Latest ScanRun if available.'))),
        managedScan: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the scan config is managed by Web Security Scanner, output only.',
            ),
          ),
        ),
        maxQps: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
            ),
          ),
        ),
        riskLevel: v.optional(
          v.pipe(
            v.picklist(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW']),
            v.description('The risk level selected for the scan'),
          ),
        ),
        schedule: v.optional(
          v.pipe(ScheduleSchema, v.description('The schedule of the ScanConfig.')),
        ),
        startingUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Required. The starting URLs from which the scanner finds site pages.'),
          ),
        ),
        staticIpScan: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
            ),
          ),
        ),
        targetPlatforms: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'TARGET_PLATFORM_UNSPECIFIED',
                'APP_ENGINE',
                'COMPUTE',
                'CLOUD_RUN',
                'CLOUD_FUNCTIONS',
              ]),
            ),
            v.description(
              'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
            ),
          ),
        ),
        userAgent: v.optional(
          v.pipe(
            v.picklist([
              'USER_AGENT_UNSPECIFIED',
              'CHROME_LINUX',
              'CHROME_ANDROID',
              'SAFARI_IPHONE',
            ]),
            v.description('The user agent used during scanning.'),
          ),
        ),
      }),
    )
    .output(ScanConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentScanRuns: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListScanRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
