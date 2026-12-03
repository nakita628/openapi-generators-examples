import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountSchema,
  AccountsSchema,
  AdClientSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdStyleSchema,
  AdUnitSchema,
  AdUnitsSchema,
  AssociationSessionSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  ReportSchema,
  UrlChannelSchema,
  UrlChannelsSchema,
} from './components'

export const contract = {
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['accounts'],
      description: 'List hosted accounts associated with this AdSense account by ad client id.',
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
        filterAdClientId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    )
    .output(AccountsSchema),
  getAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}',
      tags: ['accounts'],
      description: 'Get information about the selected associated AdSense account.',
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
    .output(AccountSchema),
  getAccountsAccountIdAdclients: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients',
      tags: ['accounts'],
      description: 'List all hosted ad clients in the specified hosted account.',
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
  getAccountsAccountIdAdclientsAdClientId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}',
      tags: ['accounts'],
      description:
        "Get information about one of the ad clients in the specified publisher's AdSense account.",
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
      }),
    )
    .output(AdClientSchema),
  getAccountsAccountIdAdclientsAdClientIdAdunits: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits',
      tags: ['accounts'],
      description: "List all ad units in the specified publisher's AdSense account.",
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
  postAccountsAccountIdAdclientsAdClientIdAdunits: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits',
      tags: ['accounts'],
      description: 'Insert the supplied ad unit into the specified publisher AdSense account.',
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
        code: z
          .string()
          .meta({
            description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        contentAdsSettings: z
          .object({
            backupOption: z
              .object({
                color: z
                  .string()
                  .meta({
                    description:
                      'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({ description: 'URL to use when type is set to URL.' })
                  .exactOptional(),
              })
              .meta({
                description: 'The backup option to be used in instances where no ad is available.',
              })
              .exactOptional(),
            size: z
              .string()
              .meta({
                description:
                  'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
          })
          .exactOptional(),
        customStyle: AdStyleSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#adUnit')
          .meta({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' })
          .exactOptional(),
        mobileContentAdsSettings: z
          .object({
            markupLanguage: z
              .string()
              .meta({ description: 'The markup language to use for this ad unit.' })
              .exactOptional(),
            scriptingLanguage: z
              .string()
              .meta({ description: 'The scripting language to use for this ad unit.' })
              .exactOptional(),
            size: z.string().meta({ description: 'Size of this ad unit.' }).exactOptional(),
            type: z.string().meta({ description: 'Type of this ad unit.' }).exactOptional(),
          })
          .meta({ description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this ad unit.' }).exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
          })
          .exactOptional(),
      }),
    )
    .output(AdUnitSchema),
  putAccountsAccountIdAdclientsAdClientIdAdunits: oc
    .route({
      method: 'PUT',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits',
      tags: ['accounts'],
      description: 'Update the supplied ad unit in the specified publisher AdSense account.',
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
        code: z
          .string()
          .meta({
            description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        contentAdsSettings: z
          .object({
            backupOption: z
              .object({
                color: z
                  .string()
                  .meta({
                    description:
                      'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({ description: 'URL to use when type is set to URL.' })
                  .exactOptional(),
              })
              .meta({
                description: 'The backup option to be used in instances where no ad is available.',
              })
              .exactOptional(),
            size: z
              .string()
              .meta({
                description:
                  'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
          })
          .exactOptional(),
        customStyle: AdStyleSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#adUnit')
          .meta({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' })
          .exactOptional(),
        mobileContentAdsSettings: z
          .object({
            markupLanguage: z
              .string()
              .meta({ description: 'The markup language to use for this ad unit.' })
              .exactOptional(),
            scriptingLanguage: z
              .string()
              .meta({ description: 'The scripting language to use for this ad unit.' })
              .exactOptional(),
            size: z.string().meta({ description: 'Size of this ad unit.' }).exactOptional(),
            type: z.string().meta({ description: 'Type of this ad unit.' }).exactOptional(),
          })
          .meta({ description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this ad unit.' }).exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
          })
          .exactOptional(),
      }),
    )
    .output(AdUnitSchema),
  patchAccountsAccountIdAdclientsAdClientIdAdunits: oc
    .route({
      method: 'PATCH',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits',
      tags: ['accounts'],
      description:
        'Update the supplied ad unit in the specified publisher AdSense account. This method supports patch semantics.',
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
        adUnitId: z.string(),
        code: z
          .string()
          .meta({
            description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        contentAdsSettings: z
          .object({
            backupOption: z
              .object({
                color: z
                  .string()
                  .meta({
                    description:
                      'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                  })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({ description: 'URL to use when type is set to URL.' })
                  .exactOptional(),
              })
              .meta({
                description: 'The backup option to be used in instances where no ad is available.',
              })
              .exactOptional(),
            size: z
              .string()
              .meta({
                description:
                  'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
          })
          .exactOptional(),
        customStyle: AdStyleSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#adUnit')
          .meta({ description: 'Kind of resource this is, in this case adsensehost#adUnit.' })
          .exactOptional(),
        mobileContentAdsSettings: z
          .object({
            markupLanguage: z
              .string()
              .meta({ description: 'The markup language to use for this ad unit.' })
              .exactOptional(),
            scriptingLanguage: z
              .string()
              .meta({ description: 'The scripting language to use for this ad unit.' })
              .exactOptional(),
            size: z.string().meta({ description: 'Size of this ad unit.' }).exactOptional(),
            type: z.string().meta({ description: 'Type of this ad unit.' }).exactOptional(),
          })
          .meta({ description: 'Settings specific to WAP mobile content ads (AFMC - deprecated).' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this ad unit.' }).exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
          })
          .exactOptional(),
      }),
    )
    .output(AdUnitSchema),
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}',
      tags: ['accounts'],
      description: 'Get the specified host ad unit in this AdSense account.',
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
  deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}',
      tags: ['accounts'],
      description: 'Delete the specified ad unit from the specified publisher AdSense account.',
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
      description:
        'Get ad code for the specified ad unit, attaching the specified host custom channels.',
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
        hostCustomChannelId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(AdCodeSchema),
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
      }),
    )
    .output(ReportSchema),
  getAdclients: oc
    .route({
      method: 'GET',
      path: '/adclients',
      tags: ['adclients'],
      description: 'List all host ad clients in this AdSense account.',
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
  getAdclientsAdClientId: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}',
      tags: ['adclients'],
      description: 'Get information about one of the ad clients in the Host AdSense account.',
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
      }),
    )
    .output(AdClientSchema),
  getAdclientsAdClientIdCustomchannels: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/customchannels',
      tags: ['customchannels'],
      description: 'List all host custom channels in this AdSense account.',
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
  postAdclientsAdClientIdCustomchannels: oc
    .route({
      method: 'POST',
      path: '/adclients/{adClientId}/customchannels',
      tags: ['customchannels'],
      description: 'Add a new custom channel to the host AdSense account.',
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
        code: z
          .string()
          .meta({
            description: 'Code of this custom channel, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#customChannel')
          .meta({
            description: 'Kind of resource this is, in this case adsensehost#customChannel.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
      }),
    )
    .output(CustomChannelSchema),
  putAdclientsAdClientIdCustomchannels: oc
    .route({
      method: 'PUT',
      path: '/adclients/{adClientId}/customchannels',
      tags: ['customchannels'],
      description: 'Update a custom channel in the host AdSense account.',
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
        code: z
          .string()
          .meta({
            description: 'Code of this custom channel, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#customChannel')
          .meta({
            description: 'Kind of resource this is, in this case adsensehost#customChannel.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
      }),
    )
    .output(CustomChannelSchema),
  patchAdclientsAdClientIdCustomchannels: oc
    .route({
      method: 'PATCH',
      path: '/adclients/{adClientId}/customchannels',
      tags: ['customchannels'],
      description:
        'Update a custom channel in the host AdSense account. This method supports patch semantics.',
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
        customChannelId: z.string(),
        code: z
          .string()
          .meta({
            description: 'Code of this custom channel, not necessarily unique across ad clients.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#customChannel')
          .meta({
            description: 'Kind of resource this is, in this case adsensehost#customChannel.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
      }),
    )
    .output(CustomChannelSchema),
  getAdclientsAdClientIdCustomchannelsCustomChannelId: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/customchannels/{customChannelId}',
      tags: ['customchannels'],
      description: 'Get a specific custom channel from the host AdSense account.',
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
  deleteAdclientsAdClientIdCustomchannelsCustomChannelId: oc
    .route({
      method: 'DELETE',
      path: '/adclients/{adClientId}/customchannels/{customChannelId}',
      tags: ['customchannels'],
      description: 'Delete a specific custom channel from the host AdSense account.',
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
  getAdclientsAdClientIdUrlchannels: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/urlchannels',
      tags: ['urlchannels'],
      description: 'List all host URL channels in the host AdSense account.',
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
  postAdclientsAdClientIdUrlchannels: oc
    .route({
      method: 'POST',
      path: '/adclients/{adClientId}/urlchannels',
      tags: ['urlchannels'],
      description: 'Add a new URL channel to the host AdSense account.',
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
        id: z
          .string()
          .meta({
            description:
              'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('adsensehost#urlChannel')
          .meta({ description: 'Kind of resource this is, in this case adsensehost#urlChannel.' })
          .exactOptional(),
        urlPattern: z
          .string()
          .meta({
            description:
              'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
          })
          .exactOptional(),
      }),
    )
    .output(UrlChannelSchema),
  deleteAdclientsAdClientIdUrlchannelsUrlChannelId: oc
    .route({
      method: 'DELETE',
      path: '/adclients/{adClientId}/urlchannels/{urlChannelId}',
      tags: ['urlchannels'],
      description: 'Delete a URL channel from the host AdSense account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        adClientId: z.string(),
        urlChannelId: z.string(),
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    )
    .output(UrlChannelSchema),
  getAssociationsessionsStart: oc
    .route({
      method: 'GET',
      path: '/associationsessions/start',
      tags: ['associationsessions'],
      description:
        'Create an association session for initiating an association with an AdSense user.',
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
        productCode: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['AFC', 'AFG', 'AFMC', 'AFS', 'AFV'])),
        ),
        websiteUrl: z.string(),
        callbackUrl: z.string().exactOptional(),
        userLocale: z.string().exactOptional(),
        websiteLocale: z.string().exactOptional(),
      }),
    )
    .output(AssociationSessionSchema),
  getAssociationsessionsVerify: oc
    .route({
      method: 'GET',
      path: '/associationsessions/verify',
      tags: ['associationsessions'],
      description:
        'Verify an association session after the association callback returns from AdSense signup.',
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
        token: z.string(),
      }),
    )
    .output(AssociationSessionSchema),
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
      }),
    )
    .output(ReportSchema),
}
