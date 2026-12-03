import { oc } from '@orpc/contract'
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5000),
          )
          .exactOptional(),
        useTimezoneReporting: z.stringbool().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50000),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5000),
          )
          .exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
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
      z.object({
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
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
      z.object({
        alertId: z.string(),
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        startDate: z.string(),
        endDate: z.string(),
        accountId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5000),
          )
          .exactOptional(),
        useTimezoneReporting: z.stringbool().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50000),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5000),
          )
          .exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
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
    .output(SavedAdStyleSchema),
}
