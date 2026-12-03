import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
        filterAdClientId: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
  postAccountsAccountIdAdclientsAdClientIdAdunits: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits',
      tags: ['accounts'],
      description: 'Insert the supplied ad unit into the specified publisher AdSense account.',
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
        'code?': type('string').describe(
          'Identity code of this ad unit, not necessarily unique across ad clients.',
        ),
        'contentAdsSettings?': type({
          'backupOption?': type({
            'color?': type('string').describe(
              'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
            ),
            'type?': type('string').describe(
              'Type of the backup option. Possible values are BLANK, COLOR and URL.',
            ),
            'url?': type('string').describe('URL to use when type is set to URL.'),
          }).describe('The backup option to be used in instances where no ad is available.'),
          'size?': type('string').describe(
            'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
          ),
          'type?': type('string').describe(
            'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
          ),
        }).describe(
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
        ),
        'customStyle?': AdStyleSchema,
        'id?': type('string').describe(
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#adUnit.',
        ),
        'mobileContentAdsSettings?': type({
          'markupLanguage?': type('string').describe(
            'The markup language to use for this ad unit.',
          ),
          'scriptingLanguage?': type('string').describe(
            'The scripting language to use for this ad unit.',
          ),
          'size?': type('string').describe('Size of this ad unit.'),
          'type?': type('string').describe('Type of this ad unit.'),
        }).describe('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
        'name?': type('string').describe('Name of this ad unit.'),
        'status?': type('string').describe(
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
        ),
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
        'code?': type('string').describe(
          'Identity code of this ad unit, not necessarily unique across ad clients.',
        ),
        'contentAdsSettings?': type({
          'backupOption?': type({
            'color?': type('string').describe(
              'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
            ),
            'type?': type('string').describe(
              'Type of the backup option. Possible values are BLANK, COLOR and URL.',
            ),
            'url?': type('string').describe('URL to use when type is set to URL.'),
          }).describe('The backup option to be used in instances where no ad is available.'),
          'size?': type('string').describe(
            'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
          ),
          'type?': type('string').describe(
            'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
          ),
        }).describe(
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
        ),
        'customStyle?': AdStyleSchema,
        'id?': type('string').describe(
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#adUnit.',
        ),
        'mobileContentAdsSettings?': type({
          'markupLanguage?': type('string').describe(
            'The markup language to use for this ad unit.',
          ),
          'scriptingLanguage?': type('string').describe(
            'The scripting language to use for this ad unit.',
          ),
          'size?': type('string').describe('Size of this ad unit.'),
          'type?': type('string').describe('Type of this ad unit.'),
        }).describe('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
        'name?': type('string').describe('Name of this ad unit.'),
        'status?': type('string').describe(
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
        ),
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
        adUnitId: type('string'),
        'code?': type('string').describe(
          'Identity code of this ad unit, not necessarily unique across ad clients.',
        ),
        'contentAdsSettings?': type({
          'backupOption?': type({
            'color?': type('string').describe(
              'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
            ),
            'type?': type('string').describe(
              'Type of the backup option. Possible values are BLANK, COLOR and URL.',
            ),
            'url?': type('string').describe('URL to use when type is set to URL.'),
          }).describe('The backup option to be used in instances where no ad is available.'),
          'size?': type('string').describe(
            'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
          ),
          'type?': type('string').describe(
            'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
          ),
        }).describe(
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
        ),
        'customStyle?': AdStyleSchema,
        'id?': type('string').describe(
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#adUnit.',
        ),
        'mobileContentAdsSettings?': type({
          'markupLanguage?': type('string').describe(
            'The markup language to use for this ad unit.',
          ),
          'scriptingLanguage?': type('string').describe(
            'The scripting language to use for this ad unit.',
          ),
          'size?': type('string').describe('Size of this ad unit.'),
          'type?': type('string').describe('Type of this ad unit.'),
        }).describe('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
        'name?': type('string').describe('Name of this ad unit.'),
        'status?': type('string').describe(
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
        ),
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
  deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountId}/adclients/{adClientId}/adunits/{adUnitId}',
      tags: ['accounts'],
      description: 'Delete the specified ad unit from the specified publisher AdSense account.',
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
      description:
        'Get ad code for the specified ad unit, attaching the specified host custom channels.',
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
        'hostCustomChannelId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
  getAdclientsAdClientId: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}',
      tags: ['adclients'],
      description: 'Get information about one of the ad clients in the Host AdSense account.',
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
  postAdclientsAdClientIdCustomchannels: oc
    .route({
      method: 'POST',
      path: '/adclients/{adClientId}/customchannels',
      tags: ['customchannels'],
      description: 'Add a new custom channel to the host AdSense account.',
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
        'code?': type('string').describe(
          'Code of this custom channel, not necessarily unique across ad clients.',
        ),
        'id?': type('string').describe(
          'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#customChannel.',
        ),
        'name?': type('string').describe('Name of this custom channel.'),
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
        'code?': type('string').describe(
          'Code of this custom channel, not necessarily unique across ad clients.',
        ),
        'id?': type('string').describe(
          'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#customChannel.',
        ),
        'name?': type('string').describe('Name of this custom channel.'),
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
        customChannelId: type('string'),
        'code?': type('string').describe(
          'Code of this custom channel, not necessarily unique across ad clients.',
        ),
        'id?': type('string').describe(
          'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#customChannel.',
        ),
        'name?': type('string').describe('Name of this custom channel.'),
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
  deleteAdclientsAdClientIdCustomchannelsCustomChannelId: oc
    .route({
      method: 'DELETE',
      path: '/adclients/{adClientId}/customchannels/{customChannelId}',
      tags: ['customchannels'],
      description: 'Delete a specific custom channel from the host AdSense account.',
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
  getAdclientsAdClientIdUrlchannels: oc
    .route({
      method: 'GET',
      path: '/adclients/{adClientId}/urlchannels',
      tags: ['urlchannels'],
      description: 'List all host URL channels in the host AdSense account.',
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
  postAdclientsAdClientIdUrlchannels: oc
    .route({
      method: 'POST',
      path: '/adclients/{adClientId}/urlchannels',
      tags: ['urlchannels'],
      description: 'Add a new URL channel to the host AdSense account.',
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
        'id?': type('string').describe(
          'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        ),
        'kind?': type('string').describe(
          'Kind of resource this is, in this case adsensehost#urlChannel.',
        ),
        'urlPattern?': type('string').describe(
          'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
        ),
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
      type({
        adClientId: type('string'),
        urlChannelId: type('string'),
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
        productCode: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'AFC' | 'AFG' | 'AFMC' | 'AFS' | 'AFV'").array(),
        ),
        websiteUrl: type('string'),
        'callbackUrl?': type('string'),
        'userLocale?': type('string'),
        'websiteLocale?': type('string'),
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
        token: type('string'),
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
      }),
    )
    .output(ReportSchema),
}
