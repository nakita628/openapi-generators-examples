import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleChromeManagementV1CountChromeAppRequestsResponseSchema,
  GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema,
  GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema,
  GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema,
  GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema,
  GoogleChromeManagementV1CountChromeVersionsResponseSchema,
  GoogleChromeManagementV1CountInstalledAppsResponseSchema,
  GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema,
  GoogleChromeManagementV1ListTelemetryDevicesResponseSchema,
  GoogleChromeManagementV1ListTelemetryEventsResponseSchema,
  GoogleChromeManagementV1ListTelemetryUsersResponseSchema,
  GoogleChromeManagementV1TelemetryUserSchema,
} from '../components'

export const getV1CustomerAppsCountChromeAppRequests = os
  .route({
    method: 'GET',
    path: '/v1/{customer}/apps:countChromeAppRequests',
    tags: ['customers'],
    description: 'Generate summary of app installation requests.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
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
      'orderBy?': type('string'),
      'orgUnitId?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1CountChromeAppRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerReportsCountChromeBrowsersNeedingAttention = os
  .route({
    method: 'GET',
    path: '/v1/{customer}/reports:countChromeBrowsersNeedingAttention',
    tags: ['customers'],
    description:
      'Count of Chrome Browsers that have been recently enrolled, have new policy to be synced, or have no recent activity.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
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
      'orgUnitId?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDate = os
  .route({
    method: 'GET',
    path: '/v1/{customer}/reports:countChromeDevicesReachingAutoExpirationDate',
    tags: ['customers'],
    description:
      'Generate report of the number of devices expiring in each month of the selected time frame. Devices are grouped by auto update expiration date and model. Further information can be found [here](https://support.google.com/chrome/a/answer/10564947).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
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
      'maxAueDate?': type('string'),
      'minAueDate?': type('string'),
      'orgUnitId?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerReportsCountChromeDevicesThatNeedAttention = os
  .route({
    method: 'GET',
    path: '/v1/{customer}/reports:countChromeDevicesThatNeedAttention',
    tags: ['customers'],
    description:
      'Counts of ChromeOS devices that have not synced policies or have lacked user activity in the past 28 days, are out of date, or are not complaint. Further information can be found here https://support.google.com/chrome/a/answer/10564947',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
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
      'orgUnitId?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerReportsCountChromeHardwareFleetDevices = os
  .route({
    method: 'GET',
    path: '/v1/{customer}/reports:countChromeHardwareFleetDevices',
    tags: ['customers'],
    description:
      'Counts of devices with a specific hardware specification from the requested hardware type (for example model name, processor type). Further information can be found here https://support.google.com/chrome/a/answer/10564947',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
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
      'orgUnitId?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerReportsCountChromeVersions = os
  .route({
    method: 'GET',
    path: '/v1/{customer}/reports:countChromeVersions',
    tags: ['customers'],
    description: 'Generate report of installed Chrome versions.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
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
      'orgUnitId?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1CountChromeVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerReportsCountInstalledApps = os
  .route({
    method: 'GET',
    path: '/v1/{customer}/reports:countInstalledApps',
    tags: ['customers'],
    description: 'Generate report of app installations.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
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
      'orderBy?': type('string'),
      'orgUnitId?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1CountInstalledAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CustomerReportsFindInstalledAppDevices = os
  .route({
    method: 'GET',
    path: '/v1/{customer}/reports:findInstalledAppDevices',
    tags: ['customers'],
    description:
      'Generate report of managed Chrome browser devices that have a specified app installed.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      customer: type('string'),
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
      'appId?': type('string'),
      'appType?': type(
        "'APP_TYPE_UNSPECIFIED' | 'EXTENSION' | 'APP' | 'THEME' | 'HOSTED_APP' | 'ANDROID_APP'",
      ),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'orgUnitId?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['customers'],
    description: 'Get telemetry user.',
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
      'readMask?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1TelemetryUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentTelemetryDevices = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/telemetry/devices',
    tags: ['customers'],
    description: 'List all telemetry devices.',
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
      'readMask?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1ListTelemetryDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentTelemetryEvents = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/telemetry/events',
    tags: ['customers'],
    description: 'List telemetry events.',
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
      'readMask?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1ListTelemetryEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentTelemetryUsers = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/telemetry/users',
    tags: ['customers'],
    description: 'List all telemetry users.',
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
      'readMask?': type('string'),
    }),
  )
  .output(GoogleChromeManagementV1ListTelemetryUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
