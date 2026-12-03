import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1betaName: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Gets a Finding.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(FindingSchema),
  deleteV1betaName: oc
    .route({
      method: 'DELETE',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Deletes an existing ScanConfig and its child resources.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1betaName: oc
    .route({
      method: 'PATCH',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Updates a ScanConfig. This method support partial update of a ScanConfig.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        authentication: AuthenticationSchema.exactOptional(),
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
        latestRun: ScanRunSchema.exactOptional(),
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
        schedule: ScheduleSchema.exactOptional(),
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
    .output(ScanConfigSchema),
  postV1betaNameStart: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:start',
      tags: ['projects'],
      description: 'Start a ScanRun according to the given ScanConfig.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ScanRunSchema),
  postV1betaNameStop: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:stop',
      tags: ['projects'],
      description: 'Stops a ScanRun. The stopped ScanRun is returned.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ScanRunSchema),
  getV1betaParentCrawledUrls: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/crawledUrls',
      tags: ['projects'],
      description: 'List CrawledUrls under a given ScanRun.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCrawledUrlsResponseSchema),
  getV1betaParentFindingTypeStats: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/findingTypeStats',
      tags: ['projects'],
      description: 'List all FindingTypeStats under a given ScanRun.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ListFindingTypeStatsResponseSchema),
  getV1betaParentFindings: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/findings',
      tags: ['projects'],
      description: 'List Findings under a given ScanRun.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListFindingsResponseSchema),
  getV1betaParentScanConfigs: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/scanConfigs',
      tags: ['projects'],
      description: 'Lists ScanConfigs under a given project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListScanConfigsResponseSchema),
  postV1betaParentScanConfigs: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/scanConfigs',
      tags: ['projects'],
      description: 'Creates a new ScanConfig.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        authentication: AuthenticationSchema.exactOptional(),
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
        latestRun: ScanRunSchema.exactOptional(),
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
        schedule: ScheduleSchema.exactOptional(),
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
    .output(ScanConfigSchema),
  getV1betaParentScanRuns: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/scanRuns',
      tags: ['projects'],
      description:
        'Lists ScanRuns under a given ScanConfig, in descending order of ScanRun stop time.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListScanRunsResponseSchema),
}
