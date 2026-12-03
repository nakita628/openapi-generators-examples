import { oc } from '@orpc/contract'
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        authentication: v.optional(AuthenticationSchema),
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
        latestRun: v.optional(ScanRunSchema),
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
        schedule: v.optional(ScheduleSchema),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        authentication: v.optional(AuthenticationSchema),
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
        latestRun: v.optional(ScanRunSchema),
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
        schedule: v.optional(ScheduleSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListScanRunsResponseSchema),
}
