import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
      filterAdClientId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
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
    v.object({
      accountId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(10000),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
      includeInactive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(10000),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('Identity code of this ad unit, not necessarily unique across ad clients.'),
        ),
      ),
      contentAdsSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              backupOption: v.pipe(
                v.partial(
                  v.object({
                    color: v.pipe(
                      v.string(),
                      v.description(
                        'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                      ),
                    ),
                    url: v.pipe(v.string(), v.description('URL to use when type is set to URL.')),
                  }),
                ),
                v.description(
                  'The backup option to be used in instances where no ad is available.',
                ),
              ),
              size: v.pipe(
                v.string(),
                v.description(
                  'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
                ),
              ),
            }),
          ),
          v.description(
            'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
          ),
        ),
      ),
      customStyle: v.optional(AdStyleSchema),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adsensehost#adUnit'),
          v.description('Kind of resource this is, in this case adsensehost#adUnit.'),
        ),
      ),
      mobileContentAdsSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              markupLanguage: v.pipe(
                v.string(),
                v.description('The markup language to use for this ad unit.'),
              ),
              scriptingLanguage: v.pipe(
                v.string(),
                v.description('The scripting language to use for this ad unit.'),
              ),
              size: v.pipe(v.string(), v.description('Size of this ad unit.')),
              type: v.pipe(v.string(), v.description('Type of this ad unit.')),
            }),
          ),
          v.description('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of this ad unit.'))),
      status: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
          ),
        ),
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
    v.object({
      accountId: v.string(),
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('Identity code of this ad unit, not necessarily unique across ad clients.'),
        ),
      ),
      contentAdsSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              backupOption: v.pipe(
                v.partial(
                  v.object({
                    color: v.pipe(
                      v.string(),
                      v.description(
                        'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                      ),
                    ),
                    url: v.pipe(v.string(), v.description('URL to use when type is set to URL.')),
                  }),
                ),
                v.description(
                  'The backup option to be used in instances where no ad is available.',
                ),
              ),
              size: v.pipe(
                v.string(),
                v.description(
                  'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
                ),
              ),
            }),
          ),
          v.description(
            'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
          ),
        ),
      ),
      customStyle: v.optional(AdStyleSchema),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adsensehost#adUnit'),
          v.description('Kind of resource this is, in this case adsensehost#adUnit.'),
        ),
      ),
      mobileContentAdsSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              markupLanguage: v.pipe(
                v.string(),
                v.description('The markup language to use for this ad unit.'),
              ),
              scriptingLanguage: v.pipe(
                v.string(),
                v.description('The scripting language to use for this ad unit.'),
              ),
              size: v.pipe(v.string(), v.description('Size of this ad unit.')),
              type: v.pipe(v.string(), v.description('Type of this ad unit.')),
            }),
          ),
          v.description('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of this ad unit.'))),
      status: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
          ),
        ),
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
    v.object({
      accountId: v.string(),
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
      adUnitId: v.string(),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('Identity code of this ad unit, not necessarily unique across ad clients.'),
        ),
      ),
      contentAdsSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              backupOption: v.pipe(
                v.partial(
                  v.object({
                    color: v.pipe(
                      v.string(),
                      v.description(
                        'Color to use when type is set to COLOR. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                      ),
                    ),
                    url: v.pipe(v.string(), v.description('URL to use when type is set to URL.')),
                  }),
                ),
                v.description(
                  'The backup option to be used in instances where no ad is available.',
                ),
              ),
              size: v.pipe(
                v.string(),
                v.description(
                  'Size of this ad unit. Size values are in the form SIZE_{width}_{height}.',
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'Type of this ad unit. Possible values are TEXT, TEXT_IMAGE, IMAGE and LINK.',
                ),
              ),
            }),
          ),
          v.description(
            'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
          ),
        ),
      ),
      customStyle: v.optional(AdStyleSchema),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adsensehost#adUnit'),
          v.description('Kind of resource this is, in this case adsensehost#adUnit.'),
        ),
      ),
      mobileContentAdsSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              markupLanguage: v.pipe(
                v.string(),
                v.description('The markup language to use for this ad unit.'),
              ),
              scriptingLanguage: v.pipe(
                v.string(),
                v.description('The scripting language to use for this ad unit.'),
              ),
              size: v.pipe(v.string(), v.description('Size of this ad unit.')),
              type: v.pipe(v.string(), v.description('Type of this ad unit.')),
            }),
          ),
          v.description('Settings specific to WAP mobile content ads (AFMC - deprecated).'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of this ad unit.'))),
      status: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
          ),
        ),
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
    v.object({
      accountId: v.string(),
      adClientId: v.string(),
      adUnitId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      adClientId: v.string(),
      adUnitId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      adClientId: v.string(),
      adUnitId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
      hostCustomChannelId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      accountId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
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
      userIp: v.optional(v.string()),
      startDate: v.string(),
      endDate: v.string(),
      dimension: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      locale: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 50000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(50000),
        ),
      ),
      metric: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      startIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 5000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(5000),
        ),
      ),
    }),
  )
  .output(ReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
