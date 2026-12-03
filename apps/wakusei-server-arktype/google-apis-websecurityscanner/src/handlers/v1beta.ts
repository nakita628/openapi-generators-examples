import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getV1betaName = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Gets a Finding.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(FindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1betaName = os
  .route({
    method: 'DELETE',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Deletes an existing ScanConfig and its child resources.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1betaName = os
  .route({
    method: 'PATCH',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Updates a ScanConfig. This method support partial update of a ScanConfig.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'authentication?': AuthenticationSchema,
      'blacklistPatterns?': type('string[]').describe(
        'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
      ),
      'displayName?': type('string').describe(
        'Required. The user provided display name of the ScanConfig.',
      ),
      'exportToSecurityCommandCenter?': type(
        "'EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED' | 'ENABLED' | 'DISABLED'",
      ).describe('Controls export of scan configurations and results to Security Command Center.'),
      'ignoreHttpStatusErrors?': type('boolean').describe(
        'Whether to keep scanning even if most requests return HTTP error codes.',
      ),
      'latestRun?': ScanRunSchema,
      'managedScan?': type('boolean').describe(
        'Whether the scan config is managed by Web Security Scanner, output only.',
      ),
      'maxQps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
      ),
      'riskLevel?': type("'RISK_LEVEL_UNSPECIFIED' | 'NORMAL' | 'LOW'").describe(
        'The risk level selected for the scan',
      ),
      'schedule?': ScheduleSchema,
      'startingUrls?': type('string[]').describe(
        'Required. The starting URLs from which the scanner finds site pages.',
      ),
      'staticIpScan?': type('boolean').describe(
        'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
      ),
      'targetPlatforms?': type(
        "'TARGET_PLATFORM_UNSPECIFIED' | 'APP_ENGINE' | 'COMPUTE' | 'CLOUD_RUN' | 'CLOUD_FUNCTIONS'",
      )
        .array()
        .describe(
          'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
        ),
      'userAgent?': type(
        "'USER_AGENT_UNSPECIFIED' | 'CHROME_LINUX' | 'CHROME_ANDROID' | 'SAFARI_IPHONE'",
      ).describe('The user agent used during scanning.'),
    }),
  )
  .output(ScanConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaNameStart = os
  .route({
    method: 'POST',
    path: '/v1beta/{name}:start',
    tags: ['projects'],
    description: 'Start a ScanRun according to the given ScanConfig.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ScanRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaNameStop = os
  .route({
    method: 'POST',
    path: '/v1beta/{name}:stop',
    tags: ['projects'],
    description: 'Stops a ScanRun. The stopped ScanRun is returned.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ScanRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentCrawledUrls = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/crawledUrls',
    tags: ['projects'],
    description: 'List CrawledUrls under a given ScanRun.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListCrawledUrlsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentFindingTypeStats = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/findingTypeStats',
    tags: ['projects'],
    description: 'List all FindingTypeStats under a given ScanRun.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListFindingTypeStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentFindings = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/findings',
    tags: ['projects'],
    description: 'List Findings under a given ScanRun.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListFindingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentScanConfigs = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/scanConfigs',
    tags: ['projects'],
    description: 'Lists ScanConfigs under a given project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListScanConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentScanConfigs = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/scanConfigs',
    tags: ['projects'],
    description: 'Creates a new ScanConfig.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'authentication?': AuthenticationSchema,
      'blacklistPatterns?': type('string[]').describe(
        'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
      ),
      'displayName?': type('string').describe(
        'Required. The user provided display name of the ScanConfig.',
      ),
      'exportToSecurityCommandCenter?': type(
        "'EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED' | 'ENABLED' | 'DISABLED'",
      ).describe('Controls export of scan configurations and results to Security Command Center.'),
      'ignoreHttpStatusErrors?': type('boolean').describe(
        'Whether to keep scanning even if most requests return HTTP error codes.',
      ),
      'latestRun?': ScanRunSchema,
      'managedScan?': type('boolean').describe(
        'Whether the scan config is managed by Web Security Scanner, output only.',
      ),
      'maxQps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
      ),
      'name?': type('string').describe(
        "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
      ),
      'riskLevel?': type("'RISK_LEVEL_UNSPECIFIED' | 'NORMAL' | 'LOW'").describe(
        'The risk level selected for the scan',
      ),
      'schedule?': ScheduleSchema,
      'startingUrls?': type('string[]').describe(
        'Required. The starting URLs from which the scanner finds site pages.',
      ),
      'staticIpScan?': type('boolean').describe(
        'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
      ),
      'targetPlatforms?': type(
        "'TARGET_PLATFORM_UNSPECIFIED' | 'APP_ENGINE' | 'COMPUTE' | 'CLOUD_RUN' | 'CLOUD_FUNCTIONS'",
      )
        .array()
        .describe(
          'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
        ),
      'userAgent?': type(
        "'USER_AGENT_UNSPECIFIED' | 'CHROME_LINUX' | 'CHROME_ANDROID' | 'SAFARI_IPHONE'",
      ).describe('The user agent used during scanning.'),
    }),
  )
  .output(ScanConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentScanRuns = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/scanRuns',
    tags: ['projects'],
    description:
      'Lists ScanRuns under a given ScanConfig, in descending order of ScanRun stop time.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListScanRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
