import { os } from '@orpc/server'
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
  ReportSchema,
} from '../components'

export const getAccounts = os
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
  .output(AccountsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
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
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclients = os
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
  .output(AdClientsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientId = os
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
  .output(AdClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdAdunits = os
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
  .output(AdUnitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdAdclientsAdClientIdAdunits = os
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
        'markupLanguage?': type('string').describe('The markup language to use for this ad unit.'),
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
  .output(AdUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsAccountIdAdclientsAdClientIdAdunits = os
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
        'markupLanguage?': type('string').describe('The markup language to use for this ad unit.'),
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
  .output(AdUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsAccountIdAdclientsAdClientIdAdunits = os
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
        'markupLanguage?': type('string').describe('The markup language to use for this ad unit.'),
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
  .output(AdUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId = os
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
  .output(AdUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitId = os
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
  .output(AdUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcode = os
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
  .output(AdCodeSchema)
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
  .output(ReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
