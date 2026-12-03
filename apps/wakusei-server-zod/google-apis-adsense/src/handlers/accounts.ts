import { os } from '@orpc/server'
import * as z from 'zod'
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
  PaymentsSchema,
  SavedAdStyleSchema,
  SavedAdStylesSchema,
  SavedReportsSchema,
  UrlChannelsSchema,
} from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['accounts'],
    description: 'List all accounts available to this AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(AccountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}',
    tags: ['accounts'],
    description: 'Get information about the selected AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      tree: z.stringbool().exactOptional(),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclients = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients',
    tags: ['accounts'],
    description: 'List all ad clients in the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(AdClientsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdAdcode = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients/{adClientId}/adcode',
    tags: ['accounts'],
    description: 'Get Auto ad code for a given ad client.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      adClientId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      tagPartner: z.string().exactOptional(),
    }),
  )
  .output(AdCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdAdunits = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients/{adClientId}/adunits',
    tags: ['accounts'],
    description: 'List all ad units in the specified ad client for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      adClientId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      includeInactive: z.stringbool().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(AdUnitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}',
    tags: ['accounts'],
    description: 'Gets the specified ad unit in the specified ad client for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      adClientId: z.string(),
      adUnitId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(AdUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}/adcode',
    tags: ['accounts'],
    description: 'Get ad code for the specified ad unit.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      adClientId: z.string(),
      adUnitId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(AdCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannels = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}/customchannels',
    tags: ['accounts'],
    description: 'List all custom channels which the specified ad unit belongs to.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      adClientId: z.string(),
      adUnitId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(CustomChannelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdCustomchannels = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients/{adClientId}/customchannels',
    tags: ['accounts'],
    description: 'List all custom channels in the specified ad client for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      adClientId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(CustomChannelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients/{adClientId}/customchannels/{customChannelId}',
    tags: ['accounts'],
    description:
      'Get the specified custom channel from the specified ad client for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      adClientId: z.string(),
      customChannelId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(CustomChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients/{adClientId}/customchannels/{customChannelId}/adunits',
    tags: ['accounts'],
    description: 'List all ad units in the specified custom channel.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      adClientId: z.string(),
      customChannelId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      includeInactive: z.stringbool().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(AdUnitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdUrlchannels = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/adclients/{adClientId}/urlchannels',
    tags: ['accounts'],
    description: 'List all URL channels in the specified ad client for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      adClientId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(UrlChannelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAlerts = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/alerts',
    tags: ['accounts'],
    description: 'List the alerts for the specified AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      locale: z.string().exactOptional(),
    }),
  )
  .output(AlertsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountIdAlertsAlertId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{accountId}/alerts/{alertId}',
    tags: ['accounts'],
    description:
      'Dismiss (delete) the specified alert from the specified publisher AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      alertId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdPayments = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/payments',
    tags: ['accounts'],
    description: 'List the payments for the specified AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(PaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdReports = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/reports',
    tags: ['accounts'],
    description:
      'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      startDate: z.string(),
      endDate: z.string(),
      currency: z.string().exactOptional(),
      dimension: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      locale: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(50000),
        )
        .exactOptional(),
      metric: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(5000),
        )
        .exactOptional(),
      useTimezoneReporting: z.stringbool().exactOptional(),
    }),
  )
  .output(AdsenseReportsGenerateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdReportsSaved = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/reports/saved',
    tags: ['accounts'],
    description: 'List all saved reports in the specified AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(SavedReportsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdReportsSavedReportId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/reports/{savedReportId}',
    tags: ['accounts'],
    description:
      'Generate an AdSense report based on the saved report ID sent in the query parameters.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      savedReportId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(50000),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(5000),
        )
        .exactOptional(),
    }),
  )
  .output(AdsenseReportsGenerateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdSavedadstyles = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/savedadstyles',
    tags: ['accounts'],
    description: 'List all saved ad styles in the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(SavedAdStylesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdSavedadstylesSavedAdStyleId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}/savedadstyles/{savedAdStyleId}',
    tags: ['accounts'],
    description: 'List a specific saved ad style for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      savedAdStyleId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(SavedAdStyleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
