import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountRefSchema,
  AccountSchema,
  AccountSummariesSchema,
  AccountTicketSchema,
  AccountTreeResponseSchema,
  AccountsSchema,
  AdWordsAccountSchema,
  ColumnsSchema,
  CustomDataSourcesSchema,
  CustomDimensionSchema,
  CustomDimensionsSchema,
  CustomMetricSchema,
  CustomMetricsSchema,
  EntityAdWordsLinkSchema,
  EntityAdWordsLinksSchema,
  EntityUserLinkSchema,
  EntityUserLinksSchema,
  ExperimentSchema,
  ExperimentsSchema,
  FilterExpressionSchema,
  FilterRefSchema,
  FilterSchema,
  FiltersSchema,
  GaDataSchema,
  GoalSchema,
  GoalsSchema,
  HashClientIdResponseSchema,
  IncludeConditionsSchema,
  LinkedForeignAccountSchema,
  McfDataSchema,
  ProfileFilterLinkSchema,
  ProfileFilterLinksSchema,
  ProfileRefSchema,
  ProfileSchema,
  ProfilesSchema,
  RealtimeDataSchema,
  RemarketingAudienceSchema,
  RemarketingAudiencesSchema,
  SegmentsSchema,
  UnsampledReportSchema,
  UnsampledReportsSchema,
  UploadSchema,
  UploadsSchema,
  UserDeletionRequestSchema,
  UserRefSchema,
  WebPropertyRefSchema,
  WebpropertiesSchema,
  WebpropertySchema,
} from './components'

export const contract = {
  getDataGa: oc
    .route({
      method: 'GET',
      path: '/data/ga',
      tags: ['data'],
      description: 'Returns Analytics data for a view (profile).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        ids: v.string(),
        'start-date': v.string(),
        'end-date': v.string(),
        metrics: v.string(),
        dimensions: v.optional(v.string()),
        filters: v.optional(v.string()),
        'include-empty-rows': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        output: v.optional(v.picklist(['dataTable', 'json'])),
        samplingLevel: v.optional(v.picklist(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
        segment: v.optional(v.string()),
        sort: v.optional(v.string()),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(GaDataSchema),
  getDataMcf: oc
    .route({
      method: 'GET',
      path: '/data/mcf',
      tags: ['data'],
      description: 'Returns Analytics Multi-Channel Funnels data for a view (profile).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        ids: v.string(),
        'start-date': v.string(),
        'end-date': v.string(),
        metrics: v.string(),
        dimensions: v.optional(v.string()),
        filters: v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        samplingLevel: v.optional(v.picklist(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
        sort: v.optional(v.string()),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(McfDataSchema),
  getDataRealtime: oc
    .route({
      method: 'GET',
      path: '/data/realtime',
      tags: ['data'],
      description: 'Returns real time data for a view (profile).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        ids: v.string(),
        metrics: v.string(),
        dimensions: v.optional(v.string()),
        filters: v.optional(v.string()),
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .output(RealtimeDataSchema),
  getManagementAccountSummaries: oc
    .route({
      method: 'GET',
      path: '/management/accountSummaries',
      tags: ['management'],
      description:
        'Lists account summaries (lightweight tree comprised of accounts/properties/profiles) to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(AccountSummariesSchema),
  getManagementAccounts: oc
    .route({
      method: 'GET',
      path: '/management/accounts',
      tags: ['management'],
      description: 'Lists all accounts to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(AccountsSchema),
  getManagementAccountsAccountIdEntityUserLinks: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/entityUserLinks',
      tags: ['management'],
      description: 'Lists account-user links for a given account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(EntityUserLinksSchema),
  postManagementAccountsAccountIdEntityUserLinks: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/entityUserLinks',
      tags: ['management'],
      description: 'Adds a new user to the given account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        alt: v.optional(v.literal('json')),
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
        entity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                accountRef: v.pipe(AccountRefSchema, v.description('Account for this link.')),
                profileRef: v.pipe(
                  ProfileRefSchema,
                  v.description('View (Profile) for this link.'),
                ),
                webPropertyRef: v.pipe(
                  WebPropertyRefSchema,
                  v.description('Web property for this link.'),
                ),
              }),
            ),
            v.description(
              'Entity for this link. It can be an account, a web property, or a view (profile).',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Entity user link ID'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#entityUserLink'),
            v.description('Resource type for entity user link.'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                local: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                  ),
                ),
              }),
            ),
            v.description('Permissions the user has for this entity.'),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('Self link for this resource.'))),
        userRef: v.optional(UserRefSchema),
      }),
    )
    .output(EntityUserLinkSchema),
  putManagementAccountsAccountIdEntityUserLinksLinkId: oc
    .route({
      method: 'PUT',
      path: '/management/accounts/{accountId}/entityUserLinks/{linkId}',
      tags: ['management'],
      description: 'Updates permissions for an existing user on the given account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        linkId: v.string(),
        alt: v.optional(v.literal('json')),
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
        entity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                accountRef: v.pipe(AccountRefSchema, v.description('Account for this link.')),
                profileRef: v.pipe(
                  ProfileRefSchema,
                  v.description('View (Profile) for this link.'),
                ),
                webPropertyRef: v.pipe(
                  WebPropertyRefSchema,
                  v.description('Web property for this link.'),
                ),
              }),
            ),
            v.description(
              'Entity for this link. It can be an account, a web property, or a view (profile).',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Entity user link ID'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#entityUserLink'),
            v.description('Resource type for entity user link.'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                local: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                  ),
                ),
              }),
            ),
            v.description('Permissions the user has for this entity.'),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('Self link for this resource.'))),
        userRef: v.optional(UserRefSchema),
      }),
    )
    .output(EntityUserLinkSchema),
  deleteManagementAccountsAccountIdEntityUserLinksLinkId: oc
    .route({
      method: 'DELETE',
      path: '/management/accounts/{accountId}/entityUserLinks/{linkId}',
      tags: ['management'],
      description: 'Removes a user from the given account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        linkId: v.string(),
        alt: v.optional(v.literal('json')),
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
    ),
  getManagementAccountsAccountIdFilters: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/filters',
      tags: ['management'],
      description: 'Lists all filters for an account',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(FiltersSchema),
  postManagementAccountsAccountIdFilters: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/filters',
      tags: ['management'],
      description: 'Create a new filter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        alt: v.optional(v.literal('json')),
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
        advancedDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                caseSensitive: v.pipe(
                  v.boolean(),
                  v.description('Indicates if the filter expressions are case sensitive.'),
                ),
                extractA: v.pipe(v.string(), v.description('Expression to extract from field A.')),
                extractB: v.pipe(v.string(), v.description('Expression to extract from field B.')),
                fieldA: v.pipe(v.string(), v.description('Field A.')),
                fieldAIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                fieldARequired: v.pipe(
                  v.boolean(),
                  v.description('Indicates if field A is required to match.'),
                ),
                fieldB: v.pipe(v.string(), v.description('Field B.')),
                fieldBIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                fieldBRequired: v.pipe(
                  v.boolean(),
                  v.description('Indicates if field B is required to match.'),
                ),
                outputConstructor: v.pipe(
                  v.string(),
                  v.description('Expression used to construct the output value.'),
                ),
                outputToField: v.pipe(v.string(), v.description('Output field.')),
                outputToFieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                overrideOutputField: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
                  ),
                ),
              }),
            ),
            v.description('Details for the filter of the type ADVANCED.'),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this filter was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        excludeDetails: v.optional(FilterExpressionSchema),
        id: v.optional(v.pipe(v.string(), v.description('Filter ID.'))),
        includeDetails: v.optional(FilterExpressionSchema),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#filter'),
            v.description('Resource type for Analytics filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lowercaseDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Field to use in the filter.')),
                fieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
              }),
            ),
            v.description('Details for the filter of the type LOWER.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this filter.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the account to which this filter belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#account'),
                v.description('Value is "analytics#account".'),
              ),
            }),
            v.description(
              'Parent link for this filter. Points to the account to which this filter belongs.',
            ),
          ),
        ),
        searchAndReplaceDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                caseSensitive: v.pipe(
                  v.boolean(),
                  v.description('Determines if the filter is case sensitive.'),
                ),
                field: v.pipe(v.string(), v.description('Field to use in the filter.')),
                fieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                replaceString: v.pipe(
                  v.string(),
                  v.description('Term to replace the search term with.'),
                ),
                searchString: v.pipe(v.string(), v.description('Term to search.')),
              }),
            ),
            v.description('Details for the filter of the type SEARCH_AND_REPLACE.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this filter was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uppercaseDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Field to use in the filter.')),
                fieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
              }),
            ),
            v.description('Details for the filter of the type UPPER.'),
          ),
        ),
      }),
    )
    .output(FilterSchema),
  getManagementAccountsAccountIdFiltersFilterId: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/filters/{filterId}',
      tags: ['management'],
      description: 'Returns filters to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        filterId: v.string(),
        alt: v.optional(v.literal('json')),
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
    .output(FilterSchema),
  putManagementAccountsAccountIdFiltersFilterId: oc
    .route({
      method: 'PUT',
      path: '/management/accounts/{accountId}/filters/{filterId}',
      tags: ['management'],
      description: 'Updates an existing filter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        filterId: v.string(),
        alt: v.optional(v.literal('json')),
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
        advancedDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                caseSensitive: v.pipe(
                  v.boolean(),
                  v.description('Indicates if the filter expressions are case sensitive.'),
                ),
                extractA: v.pipe(v.string(), v.description('Expression to extract from field A.')),
                extractB: v.pipe(v.string(), v.description('Expression to extract from field B.')),
                fieldA: v.pipe(v.string(), v.description('Field A.')),
                fieldAIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                fieldARequired: v.pipe(
                  v.boolean(),
                  v.description('Indicates if field A is required to match.'),
                ),
                fieldB: v.pipe(v.string(), v.description('Field B.')),
                fieldBIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                fieldBRequired: v.pipe(
                  v.boolean(),
                  v.description('Indicates if field B is required to match.'),
                ),
                outputConstructor: v.pipe(
                  v.string(),
                  v.description('Expression used to construct the output value.'),
                ),
                outputToField: v.pipe(v.string(), v.description('Output field.')),
                outputToFieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                overrideOutputField: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
                  ),
                ),
              }),
            ),
            v.description('Details for the filter of the type ADVANCED.'),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this filter was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        excludeDetails: v.optional(FilterExpressionSchema),
        id: v.optional(v.pipe(v.string(), v.description('Filter ID.'))),
        includeDetails: v.optional(FilterExpressionSchema),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#filter'),
            v.description('Resource type for Analytics filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lowercaseDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Field to use in the filter.')),
                fieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
              }),
            ),
            v.description('Details for the filter of the type LOWER.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this filter.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the account to which this filter belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#account'),
                v.description('Value is "analytics#account".'),
              ),
            }),
            v.description(
              'Parent link for this filter. Points to the account to which this filter belongs.',
            ),
          ),
        ),
        searchAndReplaceDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                caseSensitive: v.pipe(
                  v.boolean(),
                  v.description('Determines if the filter is case sensitive.'),
                ),
                field: v.pipe(v.string(), v.description('Field to use in the filter.')),
                fieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                replaceString: v.pipe(
                  v.string(),
                  v.description('Term to replace the search term with.'),
                ),
                searchString: v.pipe(v.string(), v.description('Term to search.')),
              }),
            ),
            v.description('Details for the filter of the type SEARCH_AND_REPLACE.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this filter was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uppercaseDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Field to use in the filter.')),
                fieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
              }),
            ),
            v.description('Details for the filter of the type UPPER.'),
          ),
        ),
      }),
    )
    .output(FilterSchema),
  deleteManagementAccountsAccountIdFiltersFilterId: oc
    .route({
      method: 'DELETE',
      path: '/management/accounts/{accountId}/filters/{filterId}',
      tags: ['management'],
      description: 'Delete a filter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        filterId: v.string(),
        alt: v.optional(v.literal('json')),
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
    .output(FilterSchema),
  patchManagementAccountsAccountIdFiltersFilterId: oc
    .route({
      method: 'PATCH',
      path: '/management/accounts/{accountId}/filters/{filterId}',
      tags: ['management'],
      description: 'Updates an existing filter. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        filterId: v.string(),
        alt: v.optional(v.literal('json')),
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
        advancedDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                caseSensitive: v.pipe(
                  v.boolean(),
                  v.description('Indicates if the filter expressions are case sensitive.'),
                ),
                extractA: v.pipe(v.string(), v.description('Expression to extract from field A.')),
                extractB: v.pipe(v.string(), v.description('Expression to extract from field B.')),
                fieldA: v.pipe(v.string(), v.description('Field A.')),
                fieldAIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                fieldARequired: v.pipe(
                  v.boolean(),
                  v.description('Indicates if field A is required to match.'),
                ),
                fieldB: v.pipe(v.string(), v.description('Field B.')),
                fieldBIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                fieldBRequired: v.pipe(
                  v.boolean(),
                  v.description('Indicates if field B is required to match.'),
                ),
                outputConstructor: v.pipe(
                  v.string(),
                  v.description('Expression used to construct the output value.'),
                ),
                outputToField: v.pipe(v.string(), v.description('Output field.')),
                outputToFieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                overrideOutputField: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
                  ),
                ),
              }),
            ),
            v.description('Details for the filter of the type ADVANCED.'),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this filter was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        excludeDetails: v.optional(FilterExpressionSchema),
        id: v.optional(v.pipe(v.string(), v.description('Filter ID.'))),
        includeDetails: v.optional(FilterExpressionSchema),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#filter'),
            v.description('Resource type for Analytics filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lowercaseDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Field to use in the filter.')),
                fieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
              }),
            ),
            v.description('Details for the filter of the type LOWER.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this filter.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the account to which this filter belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#account'),
                v.description('Value is "analytics#account".'),
              ),
            }),
            v.description(
              'Parent link for this filter. Points to the account to which this filter belongs.',
            ),
          ),
        ),
        searchAndReplaceDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                caseSensitive: v.pipe(
                  v.boolean(),
                  v.description('Determines if the filter is case sensitive.'),
                ),
                field: v.pipe(v.string(), v.description('Field to use in the filter.')),
                fieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
                replaceString: v.pipe(
                  v.string(),
                  v.description('Term to replace the search term with.'),
                ),
                searchString: v.pipe(v.string(), v.description('Term to search.')),
              }),
            ),
            v.description('Details for the filter of the type SEARCH_AND_REPLACE.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this filter was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uppercaseDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.description('Field to use in the filter.')),
                fieldIndex: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                  ),
                ),
              }),
            ),
            v.description('Details for the filter of the type UPPER.'),
          ),
        ),
      }),
    )
    .output(FilterSchema),
  getManagementAccountsAccountIdWebproperties: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties',
      tags: ['management'],
      description: 'Lists web properties to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(WebpropertiesSchema),
  postManagementAccountsAccountIdWebproperties: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties',
      tags: ['management'],
      description:
        'Create a new property if the account has fewer than 20 properties. Web properties are visible in the Google Analytics interface only if they have at least one profile.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        alt: v.optional(v.literal('json')),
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
        childLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the list of views (profiles) for this web property.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#profiles'),
                v.description('Type of the parent link. Its value is "analytics#profiles".'),
              ),
            }),
            v.description(
              'Child link for this web property. Points to the list of views (profiles) for this web property.',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this web property was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataRetentionResetOnNewActivity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
            ),
          ),
        ),
        dataRetentionTtl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
            ),
          ),
        ),
        defaultProfileId: v.optional(
          v.pipe(v.string(), v.description('Default view (profile) ID.')),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Web property ID of the form UA-XXXXX-YY.')),
        ),
        industryVertical: v.optional(
          v.pipe(
            v.string(),
            v.description('The industry vertical/category selected for this web property.'),
          ),
        ),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal ID for this web property.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#webproperty'),
            v.description('Resource type for Analytics WebProperty.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.string(),
            v.description('Level for this web property. Possible values are STANDARD or PREMIUM.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this web property.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(v.string(), v.description('Link to the account for this web property.')),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#account'),
                v.description('Type of the parent link. Its value is "analytics#account".'),
              ),
            }),
            v.description(
              'Parent link for this web property. Points to the account to which this web property belongs.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Permissions the user has for this web property.'),
          ),
        ),
        profileCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('View (Profile) count for this web property.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this web property.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        starred: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether this web property is starred or not.'),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this web property was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        websiteUrl: v.optional(
          v.pipe(v.string(), v.description('Website url for this web property.')),
        ),
      }),
    )
    .output(WebpropertySchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyId: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}',
      tags: ['management'],
      description: 'Gets a web property to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
    .output(WebpropertySchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyId: oc
    .route({
      method: 'PUT',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}',
      tags: ['management'],
      description: 'Updates an existing web property.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        childLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the list of views (profiles) for this web property.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#profiles'),
                v.description('Type of the parent link. Its value is "analytics#profiles".'),
              ),
            }),
            v.description(
              'Child link for this web property. Points to the list of views (profiles) for this web property.',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this web property was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataRetentionResetOnNewActivity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
            ),
          ),
        ),
        dataRetentionTtl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
            ),
          ),
        ),
        defaultProfileId: v.optional(
          v.pipe(v.string(), v.description('Default view (profile) ID.')),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Web property ID of the form UA-XXXXX-YY.')),
        ),
        industryVertical: v.optional(
          v.pipe(
            v.string(),
            v.description('The industry vertical/category selected for this web property.'),
          ),
        ),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal ID for this web property.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#webproperty'),
            v.description('Resource type for Analytics WebProperty.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.string(),
            v.description('Level for this web property. Possible values are STANDARD or PREMIUM.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this web property.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(v.string(), v.description('Link to the account for this web property.')),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#account'),
                v.description('Type of the parent link. Its value is "analytics#account".'),
              ),
            }),
            v.description(
              'Parent link for this web property. Points to the account to which this web property belongs.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Permissions the user has for this web property.'),
          ),
        ),
        profileCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('View (Profile) count for this web property.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this web property.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        starred: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether this web property is starred or not.'),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this web property was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        websiteUrl: v.optional(
          v.pipe(v.string(), v.description('Website url for this web property.')),
        ),
      }),
    )
    .output(WebpropertySchema),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyId: oc
    .route({
      method: 'PATCH',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}',
      tags: ['management'],
      description: 'Updates an existing web property. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        childLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the list of views (profiles) for this web property.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#profiles'),
                v.description('Type of the parent link. Its value is "analytics#profiles".'),
              ),
            }),
            v.description(
              'Child link for this web property. Points to the list of views (profiles) for this web property.',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this web property was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataRetentionResetOnNewActivity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
            ),
          ),
        ),
        dataRetentionTtl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
            ),
          ),
        ),
        defaultProfileId: v.optional(
          v.pipe(v.string(), v.description('Default view (profile) ID.')),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description('Web property ID of the form UA-XXXXX-YY.')),
        ),
        industryVertical: v.optional(
          v.pipe(
            v.string(),
            v.description('The industry vertical/category selected for this web property.'),
          ),
        ),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal ID for this web property.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#webproperty'),
            v.description('Resource type for Analytics WebProperty.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        level: v.optional(
          v.pipe(
            v.string(),
            v.description('Level for this web property. Possible values are STANDARD or PREMIUM.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this web property.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(v.string(), v.description('Link to the account for this web property.')),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#account'),
                v.description('Type of the parent link. Its value is "analytics#account".'),
              ),
            }),
            v.description(
              'Parent link for this web property. Points to the account to which this web property belongs.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Permissions the user has for this web property.'),
          ),
        ),
        profileCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('View (Profile) count for this web property.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this web property.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        starred: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether this web property is starred or not.'),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this web property was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        websiteUrl: v.optional(
          v.pipe(v.string(), v.description('Website url for this web property.')),
        ),
      }),
    )
    .output(WebpropertySchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSources: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources',
      tags: ['management'],
      description: 'List custom data sources to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(CustomDataSourcesSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadData:
    oc
      .route({
        method: 'POST',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/deleteUploadData',
        tags: ['management'],
        description: 'Delete data associated with a previous upload.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          customDataSourceId: v.string(),
          alt: v.optional(v.literal('json')),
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
          customDataImportUids: v.optional(
            v.pipe(v.array(v.string()), v.description('A list of upload UIDs.')),
          ),
        }),
      ),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads:
    oc
      .route({
        method: 'GET',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads',
        tags: ['management'],
        description: 'List uploads to which the user has access.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          customDataSourceId: v.string(),
          alt: v.optional(v.literal('json')),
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
          'max-results': v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
          ),
          'start-index': v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
          ),
        }),
      )
      .output(UploadsSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads:
    oc
      .route({
        method: 'POST',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads',
        tags: ['management'],
        description: 'Upload data for a custom data source.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          customDataSourceId: v.string(),
          alt: v.optional(v.literal('json')),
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
      .output(UploadSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadId:
    oc
      .route({
        method: 'GET',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDataSources/{customDataSourceId}/uploads/{uploadId}',
        tags: ['management'],
        description: 'List uploads to which the user has access.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          customDataSourceId: v.string(),
          uploadId: v.string(),
          alt: v.optional(v.literal('json')),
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
      .output(UploadSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions',
      tags: ['management'],
      description: 'Lists custom dimensions to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(CustomDimensionsSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions',
      tags: ['management'],
      description: 'Create a new custom dimension.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean indicating whether the custom dimension is active.'),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom dimension was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Custom dimension ID.'))),
        index: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Index of the custom dimension.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#customDimension'),
            v.description(
              'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the custom dimension.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the property to which the custom dimension belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#webproperty'),
                v.description('Type of the parent link. Set to "analytics#webproperty".'),
              ),
            }),
            v.description(
              'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description('Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for the custom dimension'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom dimension was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CustomDimensionSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
      tags: ['management'],
      description: 'Get a custom dimension to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        customDimensionId: v.string(),
        alt: v.optional(v.literal('json')),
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
    .output(CustomDimensionSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId: oc
    .route({
      method: 'PUT',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
      tags: ['management'],
      description: 'Updates an existing custom dimension.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        customDimensionId: v.string(),
        alt: v.optional(v.literal('json')),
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
        ignoreCustomDataSourceLinks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean indicating whether the custom dimension is active.'),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom dimension was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Custom dimension ID.'))),
        index: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Index of the custom dimension.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#customDimension'),
            v.description(
              'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the custom dimension.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the property to which the custom dimension belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#webproperty'),
                v.description('Type of the parent link. Set to "analytics#webproperty".'),
              ),
            }),
            v.description(
              'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description('Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for the custom dimension'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom dimension was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CustomDimensionSchema),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId: oc
    .route({
      method: 'PATCH',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customDimensions/{customDimensionId}',
      tags: ['management'],
      description: 'Updates an existing custom dimension. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        customDimensionId: v.string(),
        alt: v.optional(v.literal('json')),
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
        ignoreCustomDataSourceLinks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean indicating whether the custom dimension is active.'),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom dimension was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Custom dimension ID.'))),
        index: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Index of the custom dimension.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#customDimension'),
            v.description(
              'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the custom dimension.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the property to which the custom dimension belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#webproperty'),
                v.description('Type of the parent link. Set to "analytics#webproperty".'),
              ),
            }),
            v.description(
              'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(
            v.string(),
            v.description('Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for the custom dimension'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom dimension was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CustomDimensionSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics',
      tags: ['management'],
      description: 'Lists custom metrics to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(CustomMetricsSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics',
      tags: ['management'],
      description: 'Create a new custom metric.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean indicating whether the custom metric is active.'),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom metric was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Custom metric ID.'))),
        index: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Index of the custom metric.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#customMetric'),
            v.description(
              'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        max_value: v.optional(v.pipe(v.string(), v.description('Max value of custom metric.'))),
        min_value: v.optional(v.pipe(v.string(), v.description('Min value of custom metric.'))),
        name: v.optional(v.pipe(v.string(), v.description('Name of the custom metric.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the property to which the custom metric belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#webproperty'),
                v.description('Type of the parent link. Set to "analytics#webproperty".'),
              ),
            }),
            v.description(
              'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.description('Scope of the custom metric: HIT or PRODUCT.')),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for the custom metric'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.description('Data type of custom metric.'))),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom metric was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CustomMetricSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
      tags: ['management'],
      description: 'Get a custom metric to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        customMetricId: v.string(),
        alt: v.optional(v.literal('json')),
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
    .output(CustomMetricSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: oc
    .route({
      method: 'PUT',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
      tags: ['management'],
      description: 'Updates an existing custom metric.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        customMetricId: v.string(),
        alt: v.optional(v.literal('json')),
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
        ignoreCustomDataSourceLinks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean indicating whether the custom metric is active.'),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom metric was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Custom metric ID.'))),
        index: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Index of the custom metric.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#customMetric'),
            v.description(
              'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        max_value: v.optional(v.pipe(v.string(), v.description('Max value of custom metric.'))),
        min_value: v.optional(v.pipe(v.string(), v.description('Min value of custom metric.'))),
        name: v.optional(v.pipe(v.string(), v.description('Name of the custom metric.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the property to which the custom metric belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#webproperty'),
                v.description('Type of the parent link. Set to "analytics#webproperty".'),
              ),
            }),
            v.description(
              'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.description('Scope of the custom metric: HIT or PRODUCT.')),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for the custom metric'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.description('Data type of custom metric.'))),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom metric was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CustomMetricSchema),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: oc
    .route({
      method: 'PATCH',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/customMetrics/{customMetricId}',
      tags: ['management'],
      description: 'Updates an existing custom metric. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        customMetricId: v.string(),
        alt: v.optional(v.literal('json')),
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
        ignoreCustomDataSourceLinks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean indicating whether the custom metric is active.'),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom metric was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Custom metric ID.'))),
        index: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Index of the custom metric.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#customMetric'),
            v.description(
              'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        max_value: v.optional(v.pipe(v.string(), v.description('Max value of custom metric.'))),
        min_value: v.optional(v.pipe(v.string(), v.description('Min value of custom metric.'))),
        name: v.optional(v.pipe(v.string(), v.description('Name of the custom metric.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the property to which the custom metric belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#webproperty'),
                v.description('Type of the parent link. Set to "analytics#webproperty".'),
              ),
            }),
            v.description(
              'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
            ),
          ),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.description('Scope of the custom metric: HIT or PRODUCT.')),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for the custom metric'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.description('Data type of custom metric.'))),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the custom metric was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(CustomMetricSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks',
      tags: ['management'],
      description: 'Lists webProperty-Google Ads links for a given web property.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(EntityAdWordsLinksSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks',
      tags: ['management'],
      description: 'Creates a webProperty-Google Ads link.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        adWordsAccounts: v.optional(
          v.pipe(
            v.array(AdWordsAccountSchema),
            v.description(
              'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
            ),
          ),
        ),
        entity: v.optional(
          v.pipe(
            v.partial(v.object({ webPropertyRef: WebPropertyRefSchema })),
            v.description('Web property being linked.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Entity Google Ads link ID'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#entityAdWordsLink'),
            v.description('Resource type for entity Google Ads link.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the link. This field is required when creating a Google Ads link.',
            ),
          ),
        ),
        profileIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('IDs of linked Views (Profiles) represented as strings.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('URL link for this Google Analytics - Google Ads link.'),
          ),
        ),
      }),
    )
    .output(EntityAdWordsLinkSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    oc
      .route({
        method: 'GET',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
        tags: ['management'],
        description: 'Returns a web property-Google Ads link to which the user has access.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          webPropertyAdWordsLinkId: v.string(),
          alt: v.optional(v.literal('json')),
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
      .output(EntityAdWordsLinkSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    oc
      .route({
        method: 'PUT',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
        tags: ['management'],
        description: 'Updates an existing webProperty-Google Ads link.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          webPropertyAdWordsLinkId: v.string(),
          alt: v.optional(v.literal('json')),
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
          adWordsAccounts: v.optional(
            v.pipe(
              v.array(AdWordsAccountSchema),
              v.description(
                'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
              ),
            ),
          ),
          entity: v.optional(
            v.pipe(
              v.partial(v.object({ webPropertyRef: WebPropertyRefSchema })),
              v.description('Web property being linked.'),
            ),
          ),
          id: v.optional(v.pipe(v.string(), v.description('Entity Google Ads link ID'))),
          kind: v.optional(
            v.pipe(
              v.optional(v.string(), 'analytics#entityAdWordsLink'),
              v.description('Resource type for entity Google Ads link.'),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Name of the link. This field is required when creating a Google Ads link.',
              ),
            ),
          ),
          profileIds: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('IDs of linked Views (Profiles) represented as strings.'),
            ),
          ),
          selfLink: v.optional(
            v.pipe(
              v.string(),
              v.description('URL link for this Google Analytics - Google Ads link.'),
            ),
          ),
        }),
      )
      .output(EntityAdWordsLinkSchema),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    oc
      .route({
        method: 'DELETE',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
        tags: ['management'],
        description: 'Deletes a web property-Google Ads link.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          webPropertyAdWordsLinkId: v.string(),
          alt: v.optional(v.literal('json')),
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
      ),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    oc
      .route({
        method: 'PATCH',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityAdWordsLinks/{webPropertyAdWordsLinkId}',
        tags: ['management'],
        description:
          'Updates an existing webProperty-Google Ads link. This method supports patch semantics.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          webPropertyAdWordsLinkId: v.string(),
          alt: v.optional(v.literal('json')),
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
          adWordsAccounts: v.optional(
            v.pipe(
              v.array(AdWordsAccountSchema),
              v.description(
                'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
              ),
            ),
          ),
          entity: v.optional(
            v.pipe(
              v.partial(v.object({ webPropertyRef: WebPropertyRefSchema })),
              v.description('Web property being linked.'),
            ),
          ),
          id: v.optional(v.pipe(v.string(), v.description('Entity Google Ads link ID'))),
          kind: v.optional(
            v.pipe(
              v.optional(v.string(), 'analytics#entityAdWordsLink'),
              v.description('Resource type for entity Google Ads link.'),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Name of the link. This field is required when creating a Google Ads link.',
              ),
            ),
          ),
          profileIds: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('IDs of linked Views (Profiles) represented as strings.'),
            ),
          ),
          selfLink: v.optional(
            v.pipe(
              v.string(),
              v.description('URL link for this Google Analytics - Google Ads link.'),
            ),
          ),
        }),
      )
      .output(EntityAdWordsLinkSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks',
      tags: ['management'],
      description: 'Lists webProperty-user links for a given web property.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(EntityUserLinksSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks',
      tags: ['management'],
      description: 'Adds a new user to the given web property.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        entity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                accountRef: v.pipe(AccountRefSchema, v.description('Account for this link.')),
                profileRef: v.pipe(
                  ProfileRefSchema,
                  v.description('View (Profile) for this link.'),
                ),
                webPropertyRef: v.pipe(
                  WebPropertyRefSchema,
                  v.description('Web property for this link.'),
                ),
              }),
            ),
            v.description(
              'Entity for this link. It can be an account, a web property, or a view (profile).',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Entity user link ID'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#entityUserLink'),
            v.description('Resource type for entity user link.'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                local: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                  ),
                ),
              }),
            ),
            v.description('Permissions the user has for this entity.'),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('Self link for this resource.'))),
        userRef: v.optional(UserRefSchema),
      }),
    )
    .output(EntityUserLinkSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId: oc
    .route({
      method: 'PUT',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks/{linkId}',
      tags: ['management'],
      description: 'Updates permissions for an existing user on the given web property.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        linkId: v.string(),
        alt: v.optional(v.literal('json')),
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
        entity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                accountRef: v.pipe(AccountRefSchema, v.description('Account for this link.')),
                profileRef: v.pipe(
                  ProfileRefSchema,
                  v.description('View (Profile) for this link.'),
                ),
                webPropertyRef: v.pipe(
                  WebPropertyRefSchema,
                  v.description('Web property for this link.'),
                ),
              }),
            ),
            v.description(
              'Entity for this link. It can be an account, a web property, or a view (profile).',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Entity user link ID'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#entityUserLink'),
            v.description('Resource type for entity user link.'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                local: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                  ),
                ),
              }),
            ),
            v.description('Permissions the user has for this entity.'),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('Self link for this resource.'))),
        userRef: v.optional(UserRefSchema),
      }),
    )
    .output(EntityUserLinkSchema),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId: oc
    .route({
      method: 'DELETE',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/entityUserLinks/{linkId}',
      tags: ['management'],
      description: 'Removes a user from the given web property.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        linkId: v.string(),
        alt: v.optional(v.literal('json')),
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
    ),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles',
      tags: ['management'],
      description: 'Lists views (profiles) to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(ProfilesSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles',
      tags: ['management'],
      description: 'Create a new view (profile).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        botFilteringEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether bot filtering is enabled for this view (profile).'),
          ),
        ),
        childLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the list of goals for this view (profile).'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#goals'),
                v.description('Value is "analytics#goals".'),
              ),
            }),
            v.description(
              'Child link for this view (profile). Points to the list of goals for this view (profile).',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this view (profile) was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
            ),
          ),
        ),
        defaultPage: v.optional(
          v.pipe(v.string(), v.description('Default page for this view (profile).')),
        ),
        eCommerceTracking: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether ecommerce tracking is enabled for this view (profile).',
            ),
          ),
        ),
        enhancedECommerceTracking: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
            ),
          ),
        ),
        excludeQueryParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('The query parameters that are excluded from this view (profile).'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('View (Profile) ID.'))),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal ID for the web property to which this view (profile) belongs.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#profile'),
            v.description('Resource type for Analytics view (profile).'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this view (profile).'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the web property to which this view (profile) belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#webproperty'),
                v.description('Value is "analytics#webproperty".'),
              ),
            }),
            v.description(
              'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Permissions the user has for this view (profile).'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this view (profile).'),
            v.metadata({ readOnly: true }),
          ),
        ),
        siteSearchCategoryParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('Site search category parameters for this view (profile).'),
          ),
        ),
        siteSearchQueryParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('The site search query parameters for this view (profile).'),
          ),
        ),
        starred: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether this view (profile) is starred or not.'),
          ),
        ),
        stripSiteSearchCategoryParameters: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
            ),
          ),
        ),
        stripSiteSearchQueryParameters: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description('View (Profile) type. Supported types: WEB or APP.')),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this view (profile) was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        websiteUrl: v.optional(
          v.pipe(v.string(), v.description('Website URL for this view (profile).')),
        ),
      }),
    )
    .output(ProfileSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
      tags: ['management'],
      description: 'Gets a view (profile) to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
    .output(ProfileSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: oc
    .route({
      method: 'PUT',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
      tags: ['management'],
      description: 'Updates an existing view (profile).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        botFilteringEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether bot filtering is enabled for this view (profile).'),
          ),
        ),
        childLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the list of goals for this view (profile).'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#goals'),
                v.description('Value is "analytics#goals".'),
              ),
            }),
            v.description(
              'Child link for this view (profile). Points to the list of goals for this view (profile).',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this view (profile) was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
            ),
          ),
        ),
        defaultPage: v.optional(
          v.pipe(v.string(), v.description('Default page for this view (profile).')),
        ),
        eCommerceTracking: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether ecommerce tracking is enabled for this view (profile).',
            ),
          ),
        ),
        enhancedECommerceTracking: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
            ),
          ),
        ),
        excludeQueryParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('The query parameters that are excluded from this view (profile).'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('View (Profile) ID.'))),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal ID for the web property to which this view (profile) belongs.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#profile'),
            v.description('Resource type for Analytics view (profile).'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this view (profile).'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the web property to which this view (profile) belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#webproperty'),
                v.description('Value is "analytics#webproperty".'),
              ),
            }),
            v.description(
              'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Permissions the user has for this view (profile).'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this view (profile).'),
            v.metadata({ readOnly: true }),
          ),
        ),
        siteSearchCategoryParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('Site search category parameters for this view (profile).'),
          ),
        ),
        siteSearchQueryParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('The site search query parameters for this view (profile).'),
          ),
        ),
        starred: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether this view (profile) is starred or not.'),
          ),
        ),
        stripSiteSearchCategoryParameters: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
            ),
          ),
        ),
        stripSiteSearchQueryParameters: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description('View (Profile) type. Supported types: WEB or APP.')),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this view (profile) was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        websiteUrl: v.optional(
          v.pipe(v.string(), v.description('Website URL for this view (profile).')),
        ),
      }),
    )
    .output(ProfileSchema),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: oc
    .route({
      method: 'DELETE',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
      tags: ['management'],
      description: 'Deletes a view (profile).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
    ),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: oc
    .route({
      method: 'PATCH',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
      tags: ['management'],
      description: 'Updates an existing view (profile). This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        botFilteringEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether bot filtering is enabled for this view (profile).'),
          ),
        ),
        childLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the list of goals for this view (profile).'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#goals'),
                v.description('Value is "analytics#goals".'),
              ),
            }),
            v.description(
              'Child link for this view (profile). Points to the list of goals for this view (profile).',
            ),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this view (profile) was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
            ),
          ),
        ),
        defaultPage: v.optional(
          v.pipe(v.string(), v.description('Default page for this view (profile).')),
        ),
        eCommerceTracking: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether ecommerce tracking is enabled for this view (profile).',
            ),
          ),
        ),
        enhancedECommerceTracking: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
            ),
          ),
        ),
        excludeQueryParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('The query parameters that are excluded from this view (profile).'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('View (Profile) ID.'))),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal ID for the web property to which this view (profile) belongs.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#profile'),
            v.description('Resource type for Analytics view (profile).'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of this view (profile).'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the web property to which this view (profile) belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#webproperty'),
                v.description('Value is "analytics#webproperty".'),
              ),
            }),
            v.description(
              'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('Permissions the user has for this view (profile).'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this view (profile).'),
            v.metadata({ readOnly: true }),
          ),
        ),
        siteSearchCategoryParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('Site search category parameters for this view (profile).'),
          ),
        ),
        siteSearchQueryParameters: v.optional(
          v.pipe(
            v.string(),
            v.description('The site search query parameters for this view (profile).'),
          ),
        ),
        starred: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether this view (profile) is starred or not.'),
          ),
        ),
        stripSiteSearchCategoryParameters: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
            ),
          ),
        ),
        stripSiteSearchQueryParameters: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description('View (Profile) type. Supported types: WEB or APP.')),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this view (profile) was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        websiteUrl: v.optional(
          v.pipe(v.string(), v.description('Website URL for this view (profile).')),
        ),
      }),
    )
    .output(ProfileSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks',
      tags: ['management'],
      description: 'Lists profile-user links for a given view (profile).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(EntityUserLinksSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks',
      tags: ['management'],
      description: 'Adds a new user to the given view (profile).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        entity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                accountRef: v.pipe(AccountRefSchema, v.description('Account for this link.')),
                profileRef: v.pipe(
                  ProfileRefSchema,
                  v.description('View (Profile) for this link.'),
                ),
                webPropertyRef: v.pipe(
                  WebPropertyRefSchema,
                  v.description('Web property for this link.'),
                ),
              }),
            ),
            v.description(
              'Entity for this link. It can be an account, a web property, or a view (profile).',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Entity user link ID'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#entityUserLink'),
            v.description('Resource type for entity user link.'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                local: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                  ),
                ),
              }),
            ),
            v.description('Permissions the user has for this entity.'),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('Self link for this resource.'))),
        userRef: v.optional(UserRefSchema),
      }),
    )
    .output(EntityUserLinkSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId: oc
    .route({
      method: 'PUT',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks/{linkId}',
      tags: ['management'],
      description: 'Updates permissions for an existing user on the given view (profile).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        linkId: v.string(),
        alt: v.optional(v.literal('json')),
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
        entity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                accountRef: v.pipe(AccountRefSchema, v.description('Account for this link.')),
                profileRef: v.pipe(
                  ProfileRefSchema,
                  v.description('View (Profile) for this link.'),
                ),
                webPropertyRef: v.pipe(
                  WebPropertyRefSchema,
                  v.description('Web property for this link.'),
                ),
              }),
            ),
            v.description(
              'Entity for this link. It can be an account, a web property, or a view (profile).',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Entity user link ID'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#entityUserLink'),
            v.description('Resource type for entity user link.'),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                effective: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                local: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                  ),
                ),
              }),
            ),
            v.description('Permissions the user has for this entity.'),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('Self link for this resource.'))),
        userRef: v.optional(UserRefSchema),
      }),
    )
    .output(EntityUserLinkSchema),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId:
    oc
      .route({
        method: 'DELETE',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/entityUserLinks/{linkId}',
        tags: ['management'],
        description: 'Removes a user from the given view (profile).',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          linkId: v.string(),
          alt: v.optional(v.literal('json')),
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
      ),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments',
      tags: ['management'],
      description: 'Lists experiments to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(ExperimentsSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments',
      tags: ['management'],
      description: 'Create a new experiment.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the experiment was created. This field is read-only.'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Notes about this experiment.'))),
        editableInGaUi: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
            ),
          ),
        ),
        equalWeighting: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Experiment ID. Required for patch and update. Disallowed for create.'),
          ),
        ),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Internal ID for the web property to which this experiment belongs. This field is read-only.',
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#experiment'),
            v.description('Resource type for an Analytics experiment. This field is read-only.'),
          ),
        ),
        minimumExperimentLengthInDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
            ),
          ),
        ),
        objectiveMetric: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
            ),
          ),
        ),
        optimizationType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
            ),
          ),
        ),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Link to the view (profile) to which this experiment belongs. This field is read-only.',
                  ),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#profile'),
                v.description('Value is "analytics#profile". This field is read-only.'),
              ),
            }),
            v.description(
              'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
            ),
          ),
        ),
        reasonExperimentEnded: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
            ),
          ),
        ),
        rewriteVariationUrlsAsOriginal: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('Link for this experiment. This field is read-only.')),
        ),
        servingFramework: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
            ),
          ),
        ),
        snippet: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The snippet of code to include on the control page(s). This field is read-only.',
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
            ),
          ),
        ),
        trafficCoverage: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time the experiment was last modified. This field is read-only.'),
          ),
        ),
        variations: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                    ),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description(
                      'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                    ),
                  ),
                  weight: v.pipe(
                    v.number(),
                    v.description(
                      'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                    ),
                  ),
                  won: v.pipe(
                    v.boolean(),
                    v.description(
                      'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
            ),
          ),
        ),
        winnerConfidenceLevel: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
            ),
          ),
        ),
        winnerFound: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
            ),
          ),
        ),
      }),
    )
    .output(ExperimentSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    oc
      .route({
        method: 'GET',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
        tags: ['management'],
        description: 'Returns an experiment to which the user has access.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          experimentId: v.string(),
          alt: v.optional(v.literal('json')),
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
      .output(ExperimentSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    oc
      .route({
        method: 'PUT',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
        tags: ['management'],
        description: 'Update an existing experiment.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          experimentId: v.string(),
          alt: v.optional(v.literal('json')),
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
          created: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time the experiment was created. This field is read-only.'),
            ),
          ),
          description: v.optional(
            v.pipe(v.string(), v.description('Notes about this experiment.')),
          ),
          editableInGaUi: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
              ),
            ),
          ),
          endTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
              ),
            ),
          ),
          equalWeighting: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
              ),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('Experiment ID. Required for patch and update. Disallowed for create.'),
            ),
          ),
          internalWebPropertyId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Internal ID for the web property to which this experiment belongs. This field is read-only.',
              ),
            ),
          ),
          kind: v.optional(
            v.pipe(
              v.optional(v.string(), 'analytics#experiment'),
              v.description('Resource type for an Analytics experiment. This field is read-only.'),
            ),
          ),
          minimumExperimentLengthInDays: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
              ),
            ),
          ),
          objectiveMetric: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
              ),
            ),
          ),
          optimizationType: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
              ),
            ),
          ),
          parentLink: v.optional(
            v.pipe(
              v.object({
                href: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Link to the view (profile) to which this experiment belongs. This field is read-only.',
                    ),
                  ),
                ),
                type: v.pipe(
                  v.optional(v.string(), 'analytics#profile'),
                  v.description('Value is "analytics#profile". This field is read-only.'),
                ),
              }),
              v.description(
                'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
              ),
            ),
          ),
          reasonExperimentEnded: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
              ),
            ),
          ),
          rewriteVariationUrlsAsOriginal: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
              ),
            ),
          ),
          selfLink: v.optional(
            v.pipe(v.string(), v.description('Link for this experiment. This field is read-only.')),
          ),
          servingFramework: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
              ),
            ),
          ),
          snippet: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The snippet of code to include on the control page(s). This field is read-only.',
              ),
            ),
          ),
          startTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
              ),
            ),
          ),
          status: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
              ),
            ),
          ),
          trafficCoverage: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
              ),
            ),
          ),
          updated: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time the experiment was last modified. This field is read-only.'),
            ),
          ),
          variations: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description(
                        'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                      ),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description(
                        'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                      ),
                    ),
                    weight: v.pipe(
                      v.number(),
                      v.description(
                        'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                      ),
                    ),
                    won: v.pipe(
                      v.boolean(),
                      v.description(
                        'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description(
                'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
              ),
            ),
          ),
          winnerConfidenceLevel: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
              ),
            ),
          ),
          winnerFound: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
              ),
            ),
          ),
        }),
      )
      .output(ExperimentSchema),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    oc
      .route({
        method: 'DELETE',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
        tags: ['management'],
        description: 'Delete an experiment.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          experimentId: v.string(),
          alt: v.optional(v.literal('json')),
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
      ),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    oc
      .route({
        method: 'PATCH',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments/{experimentId}',
        tags: ['management'],
        description: 'Update an existing experiment. This method supports patch semantics.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          experimentId: v.string(),
          alt: v.optional(v.literal('json')),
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
          created: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time the experiment was created. This field is read-only.'),
            ),
          ),
          description: v.optional(
            v.pipe(v.string(), v.description('Notes about this experiment.')),
          ),
          editableInGaUi: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
              ),
            ),
          ),
          endTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
              ),
            ),
          ),
          equalWeighting: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
              ),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('Experiment ID. Required for patch and update. Disallowed for create.'),
            ),
          ),
          internalWebPropertyId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Internal ID for the web property to which this experiment belongs. This field is read-only.',
              ),
            ),
          ),
          kind: v.optional(
            v.pipe(
              v.optional(v.string(), 'analytics#experiment'),
              v.description('Resource type for an Analytics experiment. This field is read-only.'),
            ),
          ),
          minimumExperimentLengthInDays: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
              ),
            ),
          ),
          objectiveMetric: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
              ),
            ),
          ),
          optimizationType: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
              ),
            ),
          ),
          parentLink: v.optional(
            v.pipe(
              v.object({
                href: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Link to the view (profile) to which this experiment belongs. This field is read-only.',
                    ),
                  ),
                ),
                type: v.pipe(
                  v.optional(v.string(), 'analytics#profile'),
                  v.description('Value is "analytics#profile". This field is read-only.'),
                ),
              }),
              v.description(
                'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
              ),
            ),
          ),
          reasonExperimentEnded: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
              ),
            ),
          ),
          rewriteVariationUrlsAsOriginal: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
              ),
            ),
          ),
          selfLink: v.optional(
            v.pipe(v.string(), v.description('Link for this experiment. This field is read-only.')),
          ),
          servingFramework: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
              ),
            ),
          ),
          snippet: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The snippet of code to include on the control page(s). This field is read-only.',
              ),
            ),
          ),
          startTime: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
              ),
            ),
          ),
          status: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
              ),
            ),
          ),
          trafficCoverage: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
              ),
            ),
          ),
          updated: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time the experiment was last modified. This field is read-only.'),
            ),
          ),
          variations: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description(
                        'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                      ),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description(
                        'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                      ),
                    ),
                    weight: v.pipe(
                      v.number(),
                      v.description(
                        'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                      ),
                    ),
                    won: v.pipe(
                      v.boolean(),
                      v.description(
                        'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description(
                'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
              ),
            ),
          ),
          winnerConfidenceLevel: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
              ),
            ),
          ),
          winnerFound: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
              ),
            ),
          ),
        }),
      )
      .output(ExperimentSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals',
      tags: ['management'],
      description: 'Lists goals to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(GoalsSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals',
      tags: ['management'],
      description: 'Create a new goal.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        active: v.optional(
          v.pipe(v.boolean(), v.description('Determines whether this goal is active.')),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this goal was created.'),
          ),
        ),
        eventDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                eventConditions: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        comparisonType: v.pipe(
                          v.string(),
                          v.description(
                            'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                          ),
                        ),
                        comparisonValue: v.pipe(
                          v.string(),
                          v.description('Value used for this comparison.'),
                        ),
                        expression: v.pipe(
                          v.string(),
                          v.description('Expression used for this match.'),
                        ),
                        matchType: v.pipe(
                          v.string(),
                          v.description(
                            'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                          ),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description('List of event conditions.'),
                ),
                useEventValue: v.pipe(
                  v.boolean(),
                  v.description(
                    'Determines if the event value should be used as the value for this goal.',
                  ),
                ),
              }),
            ),
            v.description('Details for the goal of the type EVENT.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Goal ID.'))),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal ID for the web property to which this goal belongs.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#goal'),
            v.description('Resource type for an Analytics goal.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Goal name.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the view (profile) to which this goal belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#profile'),
                v.description('Value is "analytics#profile".'),
              ),
            }),
            v.description(
              'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('Link for this goal.'))),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this goal was last modified.'),
          ),
        ),
        urlDestinationDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                caseSensitive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Determines if the goal URL must exactly match the capitalization of visited URLs.',
                  ),
                ),
                firstStepRequired: v.pipe(
                  v.boolean(),
                  v.description('Determines if the first step in this goal is required.'),
                ),
                matchType: v.pipe(
                  v.string(),
                  v.description(
                    'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
                  ),
                ),
                steps: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        name: v.pipe(v.string(), v.description('Step name.')),
                        number: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('Step number.'),
                        ),
                        url: v.pipe(v.string(), v.description('URL for this step.')),
                      }),
                    ),
                  ),
                  v.description('List of steps configured for this goal funnel.'),
                ),
                url: v.pipe(v.string(), v.description('URL for this goal.')),
              }),
            ),
            v.description('Details for the goal of the type URL_DESTINATION.'),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Goal value.'),
          ),
        ),
        visitNumPagesDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                comparisonType: v.pipe(
                  v.string(),
                  v.description(
                    'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
                  ),
                ),
                comparisonValue: v.pipe(
                  v.string(),
                  v.description('Value used for this comparison.'),
                ),
              }),
            ),
            v.description('Details for the goal of the type VISIT_NUM_PAGES.'),
          ),
        ),
        visitTimeOnSiteDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                comparisonType: v.pipe(
                  v.string(),
                  v.description(
                    'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
                  ),
                ),
                comparisonValue: v.pipe(
                  v.string(),
                  v.description('Value used for this comparison.'),
                ),
              }),
            ),
            v.description('Details for the goal of the type VISIT_TIME_ON_SITE.'),
          ),
        ),
      }),
    )
    .output(GoalSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
      tags: ['management'],
      description: 'Gets a goal to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        goalId: v.string(),
        alt: v.optional(v.literal('json')),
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
    .output(GoalSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId: oc
    .route({
      method: 'PUT',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
      tags: ['management'],
      description: 'Updates an existing goal.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        goalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        active: v.optional(
          v.pipe(v.boolean(), v.description('Determines whether this goal is active.')),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this goal was created.'),
          ),
        ),
        eventDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                eventConditions: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        comparisonType: v.pipe(
                          v.string(),
                          v.description(
                            'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                          ),
                        ),
                        comparisonValue: v.pipe(
                          v.string(),
                          v.description('Value used for this comparison.'),
                        ),
                        expression: v.pipe(
                          v.string(),
                          v.description('Expression used for this match.'),
                        ),
                        matchType: v.pipe(
                          v.string(),
                          v.description(
                            'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                          ),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description('List of event conditions.'),
                ),
                useEventValue: v.pipe(
                  v.boolean(),
                  v.description(
                    'Determines if the event value should be used as the value for this goal.',
                  ),
                ),
              }),
            ),
            v.description('Details for the goal of the type EVENT.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Goal ID.'))),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal ID for the web property to which this goal belongs.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#goal'),
            v.description('Resource type for an Analytics goal.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Goal name.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the view (profile) to which this goal belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#profile'),
                v.description('Value is "analytics#profile".'),
              ),
            }),
            v.description(
              'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('Link for this goal.'))),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this goal was last modified.'),
          ),
        ),
        urlDestinationDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                caseSensitive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Determines if the goal URL must exactly match the capitalization of visited URLs.',
                  ),
                ),
                firstStepRequired: v.pipe(
                  v.boolean(),
                  v.description('Determines if the first step in this goal is required.'),
                ),
                matchType: v.pipe(
                  v.string(),
                  v.description(
                    'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
                  ),
                ),
                steps: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        name: v.pipe(v.string(), v.description('Step name.')),
                        number: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('Step number.'),
                        ),
                        url: v.pipe(v.string(), v.description('URL for this step.')),
                      }),
                    ),
                  ),
                  v.description('List of steps configured for this goal funnel.'),
                ),
                url: v.pipe(v.string(), v.description('URL for this goal.')),
              }),
            ),
            v.description('Details for the goal of the type URL_DESTINATION.'),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Goal value.'),
          ),
        ),
        visitNumPagesDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                comparisonType: v.pipe(
                  v.string(),
                  v.description(
                    'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
                  ),
                ),
                comparisonValue: v.pipe(
                  v.string(),
                  v.description('Value used for this comparison.'),
                ),
              }),
            ),
            v.description('Details for the goal of the type VISIT_NUM_PAGES.'),
          ),
        ),
        visitTimeOnSiteDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                comparisonType: v.pipe(
                  v.string(),
                  v.description(
                    'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
                  ),
                ),
                comparisonValue: v.pipe(
                  v.string(),
                  v.description('Value used for this comparison.'),
                ),
              }),
            ),
            v.description('Details for the goal of the type VISIT_TIME_ON_SITE.'),
          ),
        ),
      }),
    )
    .output(GoalSchema),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId: oc
    .route({
      method: 'PATCH',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/goals/{goalId}',
      tags: ['management'],
      description: 'Updates an existing goal. This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        goalId: v.string(),
        alt: v.optional(v.literal('json')),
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
        active: v.optional(
          v.pipe(v.boolean(), v.description('Determines whether this goal is active.')),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this goal was created.'),
          ),
        ),
        eventDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                eventConditions: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        comparisonType: v.pipe(
                          v.string(),
                          v.description(
                            'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                          ),
                        ),
                        comparisonValue: v.pipe(
                          v.string(),
                          v.description('Value used for this comparison.'),
                        ),
                        expression: v.pipe(
                          v.string(),
                          v.description('Expression used for this match.'),
                        ),
                        matchType: v.pipe(
                          v.string(),
                          v.description(
                            'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                          ),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description('List of event conditions.'),
                ),
                useEventValue: v.pipe(
                  v.boolean(),
                  v.description(
                    'Determines if the event value should be used as the value for this goal.',
                  ),
                ),
              }),
            ),
            v.description('Details for the goal of the type EVENT.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Goal ID.'))),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal ID for the web property to which this goal belongs.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#goal'),
            v.description('Resource type for an Analytics goal.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Goal name.'))),
        parentLink: v.optional(
          v.pipe(
            v.object({
              href: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Link to the view (profile) to which this goal belongs.'),
                ),
              ),
              type: v.pipe(
                v.optional(v.string(), 'analytics#profile'),
                v.description('Value is "analytics#profile".'),
              ),
            }),
            v.description(
              'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
            ),
          ),
        ),
        selfLink: v.optional(v.pipe(v.string(), v.description('Link for this goal.'))),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this goal was last modified.'),
          ),
        ),
        urlDestinationDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                caseSensitive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Determines if the goal URL must exactly match the capitalization of visited URLs.',
                  ),
                ),
                firstStepRequired: v.pipe(
                  v.boolean(),
                  v.description('Determines if the first step in this goal is required.'),
                ),
                matchType: v.pipe(
                  v.string(),
                  v.description(
                    'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
                  ),
                ),
                steps: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        name: v.pipe(v.string(), v.description('Step name.')),
                        number: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('Step number.'),
                        ),
                        url: v.pipe(v.string(), v.description('URL for this step.')),
                      }),
                    ),
                  ),
                  v.description('List of steps configured for this goal funnel.'),
                ),
                url: v.pipe(v.string(), v.description('URL for this goal.')),
              }),
            ),
            v.description('Details for the goal of the type URL_DESTINATION.'),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Goal value.'),
          ),
        ),
        visitNumPagesDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                comparisonType: v.pipe(
                  v.string(),
                  v.description(
                    'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
                  ),
                ),
                comparisonValue: v.pipe(
                  v.string(),
                  v.description('Value used for this comparison.'),
                ),
              }),
            ),
            v.description('Details for the goal of the type VISIT_NUM_PAGES.'),
          ),
        ),
        visitTimeOnSiteDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                comparisonType: v.pipe(
                  v.string(),
                  v.description(
                    'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
                  ),
                ),
                comparisonValue: v.pipe(
                  v.string(),
                  v.description('Value used for this comparison.'),
                ),
              }),
            ),
            v.description('Details for the goal of the type VISIT_TIME_ON_SITE.'),
          ),
        ),
      }),
    )
    .output(GoalSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks',
      tags: ['management'],
      description: 'Lists all profile filter links for a profile.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(ProfileFilterLinksSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks',
      tags: ['management'],
      description: 'Create a new profile filter link.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        filterRef: v.optional(FilterRefSchema),
        id: v.optional(v.pipe(v.string(), v.description('Profile filter link ID.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#profileFilterLink'),
            v.description('Resource type for Analytics filter.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        profileRef: v.optional(ProfileRefSchema),
        rank: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
            ),
          ),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this profile filter link.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ProfileFilterLinkSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    oc
      .route({
        method: 'GET',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
        tags: ['management'],
        description: 'Returns a single profile filter link.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          linkId: v.string(),
          alt: v.optional(v.literal('json')),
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
      .output(ProfileFilterLinkSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    oc
      .route({
        method: 'PUT',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
        tags: ['management'],
        description: 'Update an existing profile filter link.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          linkId: v.string(),
          alt: v.optional(v.literal('json')),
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
          filterRef: v.optional(FilterRefSchema),
          id: v.optional(v.pipe(v.string(), v.description('Profile filter link ID.'))),
          kind: v.optional(
            v.pipe(
              v.optional(v.string(), 'analytics#profileFilterLink'),
              v.description('Resource type for Analytics filter.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          profileRef: v.optional(ProfileRefSchema),
          rank: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
              ),
            ),
          ),
          selfLink: v.optional(
            v.pipe(
              v.string(),
              v.description('Link for this profile filter link.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
      )
      .output(ProfileFilterLinkSchema),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    oc
      .route({
        method: 'DELETE',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
        tags: ['management'],
        description: 'Delete a profile filter link.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          linkId: v.string(),
          alt: v.optional(v.literal('json')),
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
      ),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    oc
      .route({
        method: 'PATCH',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/profileFilterLinks/{linkId}',
        tags: ['management'],
        description:
          'Update an existing profile filter link. This method supports patch semantics.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          linkId: v.string(),
          alt: v.optional(v.literal('json')),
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
          filterRef: v.optional(FilterRefSchema),
          id: v.optional(v.pipe(v.string(), v.description('Profile filter link ID.'))),
          kind: v.optional(
            v.pipe(
              v.optional(v.string(), 'analytics#profileFilterLink'),
              v.description('Resource type for Analytics filter.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          profileRef: v.optional(ProfileRefSchema),
          rank: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
              ),
            ),
          ),
          selfLink: v.optional(
            v.pipe(
              v.string(),
              v.description('Link for this profile filter link.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
      )
      .output(ProfileFilterLinkSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports',
      tags: ['management'],
      description: 'Lists unsampled reports to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(UnsampledReportsSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports',
      tags: ['management'],
      description: 'Create a new unsampled report.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        profileId: v.string(),
        alt: v.optional(v.literal('json')),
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
        cloudStorageDownloadDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                bucketId: v.pipe(
                  v.string(),
                  v.description('Id of the bucket the file object is stored in.'),
                ),
                objectId: v.pipe(
                  v.string(),
                  v.description('Id of the file object containing the report data.'),
                ),
              }),
            ),
            v.description('Download details for a file stored in Google Cloud Storage.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this unsampled report was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dimensions: v.optional(
          v.pipe(v.string(), v.description('The dimensions for the unsampled report.')),
        ),
        downloadType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        driveDownloadDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                documentId: v.pipe(
                  v.string(),
                  v.description('Id of the document/file containing the report data.'),
                ),
              }),
            ),
            v.description('Download details for a file stored in Google Drive.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        'end-date': v.optional(
          v.pipe(v.string(), v.description('The end date for the unsampled report.')),
        ),
        filters: v.optional(
          v.pipe(v.string(), v.description('The filters for the unsampled report.')),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Unsampled report ID.'))),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#unsampledReport'),
            v.description('Resource type for an Analytics unsampled report.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        metrics: v.optional(
          v.pipe(v.string(), v.description('The metrics for the unsampled report.')),
        ),
        segment: v.optional(
          v.pipe(v.string(), v.description('The segment for the unsampled report.')),
        ),
        selfLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Link for this unsampled report.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        'start-date': v.optional(
          v.pipe(v.string(), v.description('The start date for the unsampled report.')),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the unsampled report.'))),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this unsampled report was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(UnsampledReportSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId:
    oc
      .route({
        method: 'GET',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports/{unsampledReportId}',
        tags: ['management'],
        description: 'Returns a single unsampled report.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          unsampledReportId: v.string(),
          alt: v.optional(v.literal('json')),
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
      .output(UnsampledReportSchema),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId:
    oc
      .route({
        method: 'DELETE',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/unsampledReports/{unsampledReportId}',
        tags: ['management'],
        description: 'Deletes an unsampled report.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          profileId: v.string(),
          unsampledReportId: v.string(),
          alt: v.optional(v.literal('json')),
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
      ),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences',
      tags: ['management'],
      description: 'Lists remarketing audiences to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        type: v.optional(v.string()),
      }),
    )
    .output(RemarketingAudiencesSchema),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences: oc
    .route({
      method: 'POST',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences',
      tags: ['management'],
      description: 'Creates a new remarketing audience.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        accountId: v.string(),
        webPropertyId: v.string(),
        alt: v.optional(v.literal('json')),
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
        audienceDefinition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                includeConditions: v.pipe(
                  IncludeConditionsSchema,
                  v.description('Defines the conditions to include users to the audience.'),
                ),
              }),
            ),
            v.description(
              'The simple audience definition that will cause a user to be added to an audience.',
            ),
          ),
        ),
        audienceType: v.optional(
          v.pipe(v.string(), v.description('The type of audience, either SIMPLE or STATE_BASED.')),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this remarketing audience was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of this remarketing audience.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Remarketing Audience ID.'))),
        internalWebPropertyId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Internal ID for the web property to which this remarketing audience belongs.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#remarketingAudience'),
            v.description('Collection type.'),
          ),
        ),
        linkedAdAccounts: v.optional(
          v.pipe(
            v.array(LinkedForeignAccountSchema),
            v.description(
              'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
            ),
          ),
        ),
        linkedViews: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The views (profiles) that this remarketing audience is linked to.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of this remarketing audience.')),
        ),
        stateBasedAudienceDefinition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                excludeConditions: v.pipe(
                  v.partial(
                    v.object({
                      exclusionDuration: v.pipe(
                        v.string(),
                        v.description('Whether to make the exclusion TEMPORARY or PERMANENT.'),
                      ),
                      segment: v.pipe(
                        v.string(),
                        v.description(
                          'The segment condition that will cause a user to be removed from an audience.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Defines the conditions to exclude users from the audience.'),
                ),
                includeConditions: v.pipe(
                  IncludeConditionsSchema,
                  v.description('Defines the conditions to include users to the audience.'),
                ),
              }),
            ),
            v.description(
              'A state based audience definition that will cause a user to be added or removed from an audience.',
            ),
          ),
        ),
        updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time this remarketing audience was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(RemarketingAudienceSchema),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    oc
      .route({
        method: 'GET',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
        tags: ['management'],
        description: 'Gets a remarketing audience to which the user has access.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          remarketingAudienceId: v.string(),
          alt: v.optional(v.literal('json')),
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
      .output(RemarketingAudienceSchema),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    oc
      .route({
        method: 'PUT',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
        tags: ['management'],
        description: 'Updates an existing remarketing audience.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          remarketingAudienceId: v.string(),
          alt: v.optional(v.literal('json')),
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
          audienceDefinition: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  includeConditions: v.pipe(
                    IncludeConditionsSchema,
                    v.description('Defines the conditions to include users to the audience.'),
                  ),
                }),
              ),
              v.description(
                'The simple audience definition that will cause a user to be added to an audience.',
              ),
            ),
          ),
          audienceType: v.optional(
            v.pipe(
              v.string(),
              v.description('The type of audience, either SIMPLE or STATE_BASED.'),
            ),
          ),
          created: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time this remarketing audience was created.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('The description of this remarketing audience.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          id: v.optional(v.pipe(v.string(), v.description('Remarketing Audience ID.'))),
          internalWebPropertyId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Internal ID for the web property to which this remarketing audience belongs.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          kind: v.optional(
            v.pipe(
              v.optional(v.string(), 'analytics#remarketingAudience'),
              v.description('Collection type.'),
            ),
          ),
          linkedAdAccounts: v.optional(
            v.pipe(
              v.array(LinkedForeignAccountSchema),
              v.description(
                'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
              ),
            ),
          ),
          linkedViews: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('The views (profiles) that this remarketing audience is linked to.'),
            ),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The name of this remarketing audience.')),
          ),
          stateBasedAudienceDefinition: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  excludeConditions: v.pipe(
                    v.partial(
                      v.object({
                        exclusionDuration: v.pipe(
                          v.string(),
                          v.description('Whether to make the exclusion TEMPORARY or PERMANENT.'),
                        ),
                        segment: v.pipe(
                          v.string(),
                          v.description(
                            'The segment condition that will cause a user to be removed from an audience.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Defines the conditions to exclude users from the audience.'),
                  ),
                  includeConditions: v.pipe(
                    IncludeConditionsSchema,
                    v.description('Defines the conditions to include users to the audience.'),
                  ),
                }),
              ),
              v.description(
                'A state based audience definition that will cause a user to be added or removed from an audience.',
              ),
            ),
          ),
          updated: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time this remarketing audience was last modified.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
      )
      .output(RemarketingAudienceSchema),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    oc
      .route({
        method: 'DELETE',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
        tags: ['management'],
        description: 'Delete a remarketing audience.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          remarketingAudienceId: v.string(),
          alt: v.optional(v.literal('json')),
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
      ),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    oc
      .route({
        method: 'PATCH',
        path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences/{remarketingAudienceId}',
        tags: ['management'],
        description:
          'Updates an existing remarketing audience. This method supports patch semantics.',
        successDescription: 'Successful response',
      })
      .input(
        v.object({
          accountId: v.string(),
          webPropertyId: v.string(),
          remarketingAudienceId: v.string(),
          alt: v.optional(v.literal('json')),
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
          audienceDefinition: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  includeConditions: v.pipe(
                    IncludeConditionsSchema,
                    v.description('Defines the conditions to include users to the audience.'),
                  ),
                }),
              ),
              v.description(
                'The simple audience definition that will cause a user to be added to an audience.',
              ),
            ),
          ),
          audienceType: v.optional(
            v.pipe(
              v.string(),
              v.description('The type of audience, either SIMPLE or STATE_BASED.'),
            ),
          ),
          created: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time this remarketing audience was created.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description('The description of this remarketing audience.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          id: v.optional(v.pipe(v.string(), v.description('Remarketing Audience ID.'))),
          internalWebPropertyId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Internal ID for the web property to which this remarketing audience belongs.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          kind: v.optional(
            v.pipe(
              v.optional(v.string(), 'analytics#remarketingAudience'),
              v.description('Collection type.'),
            ),
          ),
          linkedAdAccounts: v.optional(
            v.pipe(
              v.array(LinkedForeignAccountSchema),
              v.description(
                'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
              ),
            ),
          ),
          linkedViews: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('The views (profiles) that this remarketing audience is linked to.'),
            ),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The name of this remarketing audience.')),
          ),
          stateBasedAudienceDefinition: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  excludeConditions: v.pipe(
                    v.partial(
                      v.object({
                        exclusionDuration: v.pipe(
                          v.string(),
                          v.description('Whether to make the exclusion TEMPORARY or PERMANENT.'),
                        ),
                        segment: v.pipe(
                          v.string(),
                          v.description(
                            'The segment condition that will cause a user to be removed from an audience.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Defines the conditions to exclude users from the audience.'),
                  ),
                  includeConditions: v.pipe(
                    IncludeConditionsSchema,
                    v.description('Defines the conditions to include users to the audience.'),
                  ),
                }),
              ),
              v.description(
                'A state based audience definition that will cause a user to be added or removed from an audience.',
              ),
            ),
          ),
          updated: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Time this remarketing audience was last modified.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
      )
      .output(RemarketingAudienceSchema),
  postManagementClientIdHashClientId: oc
    .route({
      method: 'POST',
      path: '/management/clientId:hashClientId',
      tags: ['management'],
      description: 'Hashes the given Client ID.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        clientId: v.optional(v.string()),
        kind: v.optional(v.optional(v.string(), 'analytics#hashClientIdRequest')),
        webPropertyId: v.optional(v.string()),
      }),
    )
    .output(HashClientIdResponseSchema),
  getManagementSegments: oc
    .route({
      method: 'GET',
      path: '/management/segments',
      tags: ['management'],
      description: 'Lists segments to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        'max-results': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'start-index': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(SegmentsSchema),
  getMetadataReportTypeColumns: oc
    .route({
      method: 'GET',
      path: '/metadata/{reportType}/columns',
      tags: ['metadata'],
      description: 'Lists all columns for a report type',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        reportType: v.string(),
        alt: v.optional(v.literal('json')),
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
    .output(ColumnsSchema),
  postProvisioningCreateAccountTicket: oc
    .route({
      method: 'POST',
      path: '/provisioning/createAccountTicket',
      tags: ['provisioning'],
      description: 'Creates an account ticket.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        account: v.optional(AccountSchema),
        id: v.optional(
          v.pipe(v.string(), v.description('Account ticket ID used to access the account ticket.')),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#accountTicket'),
            v.description('Resource type for account ticket.'),
          ),
        ),
        profile: v.optional(ProfileSchema),
        redirectUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
            ),
          ),
        ),
        webproperty: v.optional(WebpropertySchema),
      }),
    )
    .output(AccountTicketSchema),
  postProvisioningCreateAccountTree: oc
    .route({
      method: 'POST',
      path: '/provisioning/createAccountTree',
      tags: ['provisioning'],
      description: 'Provision account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        accountName: v.optional(v.string()),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#accountTreeRequest'),
            v.description('Resource type for account ticket.'),
          ),
        ),
        profileName: v.optional(v.string()),
        timezone: v.optional(v.string()),
        webpropertyName: v.optional(v.string()),
        websiteUrl: v.optional(v.string()),
      }),
    )
    .output(AccountTreeResponseSchema),
  postUserDeletionUserDeletionRequestsUpsert: oc
    .route({
      method: 'POST',
      path: '/userDeletion/userDeletionRequests:upsert',
      tags: ['userDeletion'],
      description: 'Insert or update a user deletion requests.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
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
        deletionRequestTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'This marks the point in time for which all user data before should be deleted',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        firebaseProjectId: v.optional(v.pipe(v.string(), v.description('Firebase Project Id'))),
        id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                type: v.pipe(v.string(), v.description('Type of user')),
                userId: v.pipe(v.string(), v.description("The User's id")),
              }),
            ),
            v.description('User ID.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.optional(v.string(), 'analytics#userDeletionRequest'),
            v.description('Value is "analytics#userDeletionRequest".'),
          ),
        ),
        propertyId: v.optional(v.pipe(v.string(), v.description('Property ID'))),
        webPropertyId: v.optional(
          v.pipe(v.string(), v.description('Web property ID of the form UA-XXXXX-YY.')),
        ),
      }),
    )
    .output(UserDeletionRequestSchema),
}
