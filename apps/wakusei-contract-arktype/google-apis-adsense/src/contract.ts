import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountSchema,
  AccountsSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdUnitSchema,
  AdUnitsSchema,
  AdsenseReportsGenerateResponseSchema,
  AlertsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  MetadataSchema,
  PaymentsSchema,
  SavedAdStyleSchema,
  SavedAdStylesSchema,
  SavedReportsSchema,
  UrlChannelsSchema,
} from './components'

export const contract = {
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['accounts'],
      description: 'List all accounts available to this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(AccountsSchema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}',
      tags: ['accounts'],
      description: 'Get information about the selected AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'tree?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AccountSchema),
  getAccountsAccountIdAdclients: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients',
      tags: ['accounts'],
      description: 'List all ad clients in the specified account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(AdClientsSchema),
  getAccountsAccountIdAdclientsAdClientIdAdcode: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/adcode',
      tags: ['accounts'],
      description: 'Get Auto ad code for a given ad client.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        adClientId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'tagPartner?': type('string'),
      }),
    )
    .output(AdCodeSchema),
  getAccountsAccountIdAdclientsAdClientIdAdunits: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits',
      tags: ['accounts'],
      description: 'List all ad units in the specified ad client for the specified account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        adClientId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(AdUnitsSchema),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}',
      tags: ['accounts'],
      description:
        'Gets the specified ad unit in the specified ad client for the specified account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        adClientId: type('string'),
        adUnitId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(AdUnitSchema),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}/adcode',
      tags: ['accounts'],
      description: 'Get ad code for the specified ad unit.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        adClientId: type('string'),
        adUnitId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(AdCodeSchema),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannels: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}/customchannels',
      tags: ['accounts'],
      description: 'List all custom channels which the specified ad unit belongs to.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        adClientId: type('string'),
        adUnitId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(CustomChannelsSchema),
  getAccountsAccountIdAdclientsAdClientIdCustomchannels: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/customchannels',
      tags: ['accounts'],
      description: 'List all custom channels in the specified ad client for the specified account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        adClientId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(CustomChannelsSchema),
  getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/customchannels/{customChannelId}',
      tags: ['accounts'],
      description:
        'Get the specified custom channel from the specified ad client for the specified account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        adClientId: type('string'),
        customChannelId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(CustomChannelSchema),
  getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/customchannels/{customChannelId}/adunits',
      tags: ['accounts'],
      description: 'List all ad units in the specified custom channel.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        adClientId: type('string'),
        customChannelId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(AdUnitsSchema),
  getAccountsAccountIdAdclientsAdClientIdUrlchannels: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/urlchannels',
      tags: ['accounts'],
      description: 'List all URL channels in the specified ad client for the specified account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        adClientId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(UrlChannelsSchema),
  getAccountsAccountIdAlerts: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/alerts',
      tags: ['accounts'],
      description: 'List the alerts for the specified AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'locale?': type('string'),
      }),
    )
    .output(AlertsSchema),
  deleteAccountsAccountIdAlertsAlertId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}/alerts/{alertId}',
      tags: ['accounts'],
      description:
        'Dismiss (delete) the specified alert from the specified publisher AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        alertId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    ),
  getAccountsAccountIdPayments: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/payments',
      tags: ['accounts'],
      description: 'List the payments for the specified AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(PaymentsSchema),
  getAccountsAccountIdReports: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/reports',
      tags: ['accounts'],
      description:
        'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        startDate: type('string'),
        endDate: type('string'),
        'currency?': type('string'),
        'dimension?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'locale?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50000'),
        'metric?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 5000'),
        'useTimezoneReporting?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema),
  getAccountsAccountIdReportsSaved: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/reports/saved',
      tags: ['accounts'],
      description: 'List all saved reports in the specified AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'pageToken?': type('string'),
      }),
    )
    .output(SavedReportsSchema),
  getAccountsAccountIdReportsSavedReportId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/reports/{savedReportId}',
      tags: ['accounts'],
      description:
        'Generate an AdSense report based on the saved report ID sent in the query parameters.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        savedReportId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'locale?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50000'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 5000'),
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema),
  getAccountsAccountIdSavedadstyles: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/savedadstyles',
      tags: ['accounts'],
      description: 'List all saved ad styles in the specified account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(SavedAdStylesSchema),
  getAccountsAccountIdSavedadstylesSavedAdStyleId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/savedadstyles/{savedAdStyleId}',
      tags: ['accounts'],
      description: 'List a specific saved ad style for the specified account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        savedAdStyleId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(SavedAdStyleSchema),
  getAdclients: oc
    .route({
      method: 'GET',
      path: '/adclients',
      tags: ['adclients'],
      description: 'List all ad clients in this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(AdClientsSchema),
  getAdclientsAdClientIdAdunits: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/adunits',
      tags: ['adunits'],
      description: 'List all ad units in the specified ad client for this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        adClientId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(AdUnitsSchema),
  getAdclientsAdClientIdAdunitsAdUnitId: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/adunits/{adUnitId}',
      tags: ['adunits'],
      description: 'Gets the specified ad unit in the specified ad client.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        adClientId: type('string'),
        adUnitId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(AdUnitSchema),
  getAdclientsAdClientIdAdunitsAdUnitIdAdcode: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/adunits/{adUnitId}/adcode',
      tags: ['adunits'],
      description: 'Get ad code for the specified ad unit.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        adClientId: type('string'),
        adUnitId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(AdCodeSchema),
  getAdclientsAdClientIdAdunitsAdUnitIdCustomchannels: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/adunits/{adUnitId}/customchannels',
      tags: ['adunits'],
      description: 'List all custom channels which the specified ad unit belongs to.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        adClientId: type('string'),
        adUnitId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(CustomChannelsSchema),
  getAdclientsAdClientIdCustomchannels: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/customchannels',
      tags: ['customchannels'],
      description: 'List all custom channels in the specified ad client for this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        adClientId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(CustomChannelsSchema),
  getAdclientsAdClientIdCustomchannelsCustomChannelId: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/customchannels/{customChannelId}',
      tags: ['customchannels'],
      description: 'Get the specified custom channel from the specified ad client.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        adClientId: type('string'),
        customChannelId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(CustomChannelSchema),
  getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/customchannels/{customChannelId}/adunits',
      tags: ['customchannels'],
      description: 'List all ad units in the specified custom channel.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        adClientId: type('string'),
        customChannelId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(AdUnitsSchema),
  getAdclientsAdClientIdUrlchannels: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/urlchannels',
      tags: ['urlchannels'],
      description: 'List all URL channels in the specified ad client for this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        adClientId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(UrlChannelsSchema),
  getAlerts: oc
    .route({
      method: 'GET',
      path: '/alerts',
      tags: ['alerts'],
      description: 'List the alerts for this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'locale?': type('string'),
      }),
    )
    .output(AlertsSchema),
  deleteAlertsAlertId: oc
    .route({
      method: 'DELETE',
      path: '/alerts/{alertId}',
      tags: ['alerts'],
      description: "Dismiss (delete) the specified alert from the publisher's AdSense account.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        alertId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    ),
  getMetadataDimensions: oc
    .route({
      method: 'GET',
      path: '/metadata/dimensions',
      tags: ['metadata'],
      description: 'List the metadata for the dimensions available to this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(MetadataSchema),
  getMetadataMetrics: oc
    .route({
      method: 'GET',
      path: '/metadata/metrics',
      tags: ['metadata'],
      description: 'List the metadata for the metrics available to this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(MetadataSchema),
  getPayments: oc
    .route({
      method: 'GET',
      path: '/payments',
      tags: ['payments'],
      description: 'List the payments for this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(PaymentsSchema),
  getReports: oc
    .route({
      method: 'GET',
      path: '/reports',
      tags: ['reports'],
      description:
        'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        startDate: type('string'),
        endDate: type('string'),
        'accountId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'currency?': type('string'),
        'dimension?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'locale?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50000'),
        'metric?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 5000'),
        'useTimezoneReporting?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema),
  getReportsSaved: oc
    .route({
      method: 'GET',
      path: '/reports/saved',
      tags: ['reports'],
      description: 'List all saved reports in this AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'pageToken?': type('string'),
      }),
    )
    .output(SavedReportsSchema),
  getReportsSavedReportId: oc
    .route({
      method: 'GET',
      path: '/reports/{savedReportId}',
      tags: ['reports'],
      description:
        'Generate an AdSense report based on the saved report ID sent in the query parameters.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        savedReportId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'locale?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 50000'),
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 5000'),
      }),
    )
    .output(AdsenseReportsGenerateResponseSchema),
  getSavedadstyles: oc
    .route({
      method: 'GET',
      path: '/savedadstyles',
      tags: ['savedadstyles'],
      description: "List all saved ad styles in the user's account.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': type('string'),
      }),
    )
    .output(SavedAdStylesSchema),
  getSavedadstylesSavedAdStyleId: oc
    .route({
      method: 'GET',
      path: '/savedadstyles/{savedAdStyleId}',
      tags: ['savedadstyles'],
      description: "Get a specific saved ad style from the user's account.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        savedAdStyleId: type('string'),
        'alt?': type("'csv' | 'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
      }),
    )
    .output(SavedAdStyleSchema),
}
