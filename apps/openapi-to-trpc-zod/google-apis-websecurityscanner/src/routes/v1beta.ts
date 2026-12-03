import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(FindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        authentication: AuthenticationSchema.meta({
          description:
            'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
        }).exactOptional(),
        blacklistPatterns: z
          .array(z.string())
          .meta({
            description:
              'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Required. The user provided display name of the ScanConfig.' })
          .exactOptional(),
        exportToSecurityCommandCenter: z
          .enum(['EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED', 'ENABLED', 'DISABLED'])
          .meta({
            description:
              'Controls export of scan configurations and results to Security Command Center.',
          })
          .exactOptional(),
        ignoreHttpStatusErrors: z
          .boolean()
          .meta({
            description: 'Whether to keep scanning even if most requests return HTTP error codes.',
          })
          .exactOptional(),
        latestRun: ScanRunSchema.meta({
          description: 'Latest ScanRun if available.',
        }).exactOptional(),
        managedScan: z
          .boolean()
          .meta({
            description: 'Whether the scan config is managed by Web Security Scanner, output only.',
          })
          .exactOptional(),
        maxQps: z
          .int32()
          .meta({
            description:
              'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
          })
          .exactOptional(),
        riskLevel: z
          .enum(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW'])
          .meta({ description: 'The risk level selected for the scan' })
          .exactOptional(),
        schedule: ScheduleSchema.meta({
          description: 'The schedule of the ScanConfig.',
        }).exactOptional(),
        startingUrls: z
          .array(z.string())
          .meta({
            description: 'Required. The starting URLs from which the scanner finds site pages.',
          })
          .exactOptional(),
        staticIpScan: z
          .boolean()
          .meta({
            description:
              'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
          })
          .exactOptional(),
        targetPlatforms: z
          .array(
            z.enum([
              'TARGET_PLATFORM_UNSPECIFIED',
              'APP_ENGINE',
              'COMPUTE',
              'CLOUD_RUN',
              'CLOUD_FUNCTIONS',
            ]),
          )
          .meta({
            description:
              'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
          })
          .exactOptional(),
        userAgent: z
          .enum(['USER_AGENT_UNSPECIFIED', 'CHROME_LINUX', 'CHROME_ANDROID', 'SAFARI_IPHONE'])
          .meta({ description: 'The user agent used during scanning.' })
          .exactOptional(),
      }),
    )
    .output(ScanConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(ScanRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStop: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(ScanRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentCrawledUrls: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCrawledUrlsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentFindingTypeStats: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ListFindingTypeStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentFindings: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListFindingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentScanConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListScanConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentScanConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        authentication: AuthenticationSchema.meta({
          description:
            'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
        }).exactOptional(),
        blacklistPatterns: z
          .array(z.string())
          .meta({
            description:
              'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Required. The user provided display name of the ScanConfig.' })
          .exactOptional(),
        exportToSecurityCommandCenter: z
          .enum(['EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED', 'ENABLED', 'DISABLED'])
          .meta({
            description:
              'Controls export of scan configurations and results to Security Command Center.',
          })
          .exactOptional(),
        ignoreHttpStatusErrors: z
          .boolean()
          .meta({
            description: 'Whether to keep scanning even if most requests return HTTP error codes.',
          })
          .exactOptional(),
        latestRun: ScanRunSchema.meta({
          description: 'Latest ScanRun if available.',
        }).exactOptional(),
        managedScan: z
          .boolean()
          .meta({
            description: 'Whether the scan config is managed by Web Security Scanner, output only.',
          })
          .exactOptional(),
        maxQps: z
          .int32()
          .meta({
            description:
              'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
          })
          .exactOptional(),
        riskLevel: z
          .enum(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW'])
          .meta({ description: 'The risk level selected for the scan' })
          .exactOptional(),
        schedule: ScheduleSchema.meta({
          description: 'The schedule of the ScanConfig.',
        }).exactOptional(),
        startingUrls: z
          .array(z.string())
          .meta({
            description: 'Required. The starting URLs from which the scanner finds site pages.',
          })
          .exactOptional(),
        staticIpScan: z
          .boolean()
          .meta({
            description:
              'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
          })
          .exactOptional(),
        targetPlatforms: z
          .array(
            z.enum([
              'TARGET_PLATFORM_UNSPECIFIED',
              'APP_ENGINE',
              'COMPUTE',
              'CLOUD_RUN',
              'CLOUD_FUNCTIONS',
            ]),
          )
          .meta({
            description:
              'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
          })
          .exactOptional(),
        userAgent: z
          .enum(['USER_AGENT_UNSPECIFIED', 'CHROME_LINUX', 'CHROME_ANDROID', 'SAFARI_IPHONE'])
          .meta({ description: 'The user agent used during scanning.' })
          .exactOptional(),
      }),
    )
    .output(ScanConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentScanRuns: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListScanRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
