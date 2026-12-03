import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        ids: type('string'),
        'start-date': type('string'),
        'end-date': type('string'),
        metrics: type('string'),
        'dimensions?': type('string'),
        'filters?': type('string'),
        'include-empty-rows?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'output?': type("'dataTable' | 'json'"),
        'samplingLevel?': type("'DEFAULT' | 'FASTER' | 'HIGHER_PRECISION'"),
        'segment?': type('string'),
        'sort?': type('string'),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        ids: type('string'),
        'start-date': type('string'),
        'end-date': type('string'),
        metrics: type('string'),
        'dimensions?': type('string'),
        'filters?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'samplingLevel?': type("'DEFAULT' | 'FASTER' | 'HIGHER_PRECISION'"),
        'sort?': type('string'),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        ids: type('string'),
        metrics: type('string'),
        'dimensions?': type('string'),
        'filters?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('string'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema,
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
      type({
        accountId: type('string'),
        linkId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema,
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
      type({
        accountId: type('string'),
        linkId: type('string'),
        'alt?': type("'json'"),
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
  getManagementAccountsAccountIdFilters: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/filters',
      tags: ['management'],
      description: 'Lists all filters for an account',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'advancedDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Indicates if the filter expressions are case sensitive.',
          ),
          'extractA?': type('string').describe('Expression to extract from field A.'),
          'extractB?': type('string').describe('Expression to extract from field B.'),
          'fieldA?': type('string').describe('Field A.'),
          'fieldAIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldARequired?': type('boolean').describe('Indicates if field A is required to match.'),
          'fieldB?': type('string').describe('Field B.'),
          'fieldBIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldBRequired?': type('boolean').describe('Indicates if field B is required to match.'),
          'outputConstructor?': type('string').describe(
            'Expression used to construct the output value.',
          ),
          'outputToField?': type('string').describe('Output field.'),
          'outputToFieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'overrideOutputField?': type('boolean').describe(
            'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
          ),
        }).describe('Details for the filter of the type ADVANCED.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was created.'),
        'excludeDetails?': FilterExpressionSchema,
        'id?': type('string').describe('Filter ID.'),
        'includeDetails?': FilterExpressionSchema,
        'kind?': type('string').describe('Resource type for Analytics filter.'),
        'lowercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type LOWER.'),
        'name?': type('string').describe('Name of this filter.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account to which this filter belongs.'),
          'type?': type('string').describe('Value is "analytics#account".'),
        }).describe(
          'Parent link for this filter. Points to the account to which this filter belongs.',
        ),
        'searchAndReplaceDetails?': type({
          'caseSensitive?': type('boolean').describe('Determines if the filter is case sensitive.'),
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'replaceString?': type('string').describe('Term to replace the search term with.'),
          'searchString?': type('string').describe('Term to search.'),
        }).describe('Details for the filter of the type SEARCH_AND_REPLACE.'),
        'selfLink?': type('string').describe('Link for this filter.'),
        'type?': type('string').describe(
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was last modified.'),
        'uppercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type UPPER.'),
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
      type({
        accountId: type('string'),
        filterId: type('string'),
        'alt?': type("'json'"),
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
      type({
        accountId: type('string'),
        filterId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'advancedDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Indicates if the filter expressions are case sensitive.',
          ),
          'extractA?': type('string').describe('Expression to extract from field A.'),
          'extractB?': type('string').describe('Expression to extract from field B.'),
          'fieldA?': type('string').describe('Field A.'),
          'fieldAIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldARequired?': type('boolean').describe('Indicates if field A is required to match.'),
          'fieldB?': type('string').describe('Field B.'),
          'fieldBIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldBRequired?': type('boolean').describe('Indicates if field B is required to match.'),
          'outputConstructor?': type('string').describe(
            'Expression used to construct the output value.',
          ),
          'outputToField?': type('string').describe('Output field.'),
          'outputToFieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'overrideOutputField?': type('boolean').describe(
            'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
          ),
        }).describe('Details for the filter of the type ADVANCED.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was created.'),
        'excludeDetails?': FilterExpressionSchema,
        'id?': type('string').describe('Filter ID.'),
        'includeDetails?': FilterExpressionSchema,
        'kind?': type('string').describe('Resource type for Analytics filter.'),
        'lowercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type LOWER.'),
        'name?': type('string').describe('Name of this filter.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account to which this filter belongs.'),
          'type?': type('string').describe('Value is "analytics#account".'),
        }).describe(
          'Parent link for this filter. Points to the account to which this filter belongs.',
        ),
        'searchAndReplaceDetails?': type({
          'caseSensitive?': type('boolean').describe('Determines if the filter is case sensitive.'),
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'replaceString?': type('string').describe('Term to replace the search term with.'),
          'searchString?': type('string').describe('Term to search.'),
        }).describe('Details for the filter of the type SEARCH_AND_REPLACE.'),
        'selfLink?': type('string').describe('Link for this filter.'),
        'type?': type('string').describe(
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was last modified.'),
        'uppercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type UPPER.'),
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
      type({
        accountId: type('string'),
        filterId: type('string'),
        'alt?': type("'json'"),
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
      type({
        accountId: type('string'),
        filterId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'advancedDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Indicates if the filter expressions are case sensitive.',
          ),
          'extractA?': type('string').describe('Expression to extract from field A.'),
          'extractB?': type('string').describe('Expression to extract from field B.'),
          'fieldA?': type('string').describe('Field A.'),
          'fieldAIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldARequired?': type('boolean').describe('Indicates if field A is required to match.'),
          'fieldB?': type('string').describe('Field B.'),
          'fieldBIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'fieldBRequired?': type('boolean').describe('Indicates if field B is required to match.'),
          'outputConstructor?': type('string').describe(
            'Expression used to construct the output value.',
          ),
          'outputToField?': type('string').describe('Output field.'),
          'outputToFieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'overrideOutputField?': type('boolean').describe(
            'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
          ),
        }).describe('Details for the filter of the type ADVANCED.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was created.'),
        'excludeDetails?': FilterExpressionSchema,
        'id?': type('string').describe('Filter ID.'),
        'includeDetails?': FilterExpressionSchema,
        'kind?': type('string').describe('Resource type for Analytics filter.'),
        'lowercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type LOWER.'),
        'name?': type('string').describe('Name of this filter.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account to which this filter belongs.'),
          'type?': type('string').describe('Value is "analytics#account".'),
        }).describe(
          'Parent link for this filter. Points to the account to which this filter belongs.',
        ),
        'searchAndReplaceDetails?': type({
          'caseSensitive?': type('boolean').describe('Determines if the filter is case sensitive.'),
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
          'replaceString?': type('string').describe('Term to replace the search term with.'),
          'searchString?': type('string').describe('Term to search.'),
        }).describe('Details for the filter of the type SEARCH_AND_REPLACE.'),
        'selfLink?': type('string').describe('Link for this filter.'),
        'type?': type('string').describe(
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this filter was last modified.'),
        'uppercaseDetails?': type({
          'field?': type('string').describe('Field to use in the filter.'),
          'fieldIndex?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
        }).describe('Details for the filter of the type UPPER.'),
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
      type({
        accountId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'childLink?': type({
          'href?': type('string').describe(
            'Link to the list of views (profiles) for this web property.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#profiles".',
          ),
        }).describe(
          'Child link for this web property. Points to the list of views (profiles) for this web property.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was created.'),
        'dataRetentionResetOnNewActivity?': type('boolean').describe(
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
        ),
        'dataRetentionTtl?': type('string').describe(
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
        ),
        'defaultProfileId?': type('string').describe('Default view (profile) ID.'),
        'id?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
        'industryVertical?': type('string').describe(
          'The industry vertical/category selected for this web property.',
        ),
        'internalWebPropertyId?': type('string').describe('Internal ID for this web property.'),
        'kind?': type('string').describe('Resource type for Analytics WebProperty.'),
        'level?': type('string').describe(
          'Level for this web property. Possible values are STANDARD or PREMIUM.',
        ),
        'name?': type('string').describe('Name of this web property.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account for this web property.'),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#account".',
          ),
        }).describe(
          'Parent link for this web property. Points to the account to which this web property belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
          ),
        }).describe('Permissions the user has for this web property.'),
        'profileCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('View (Profile) count for this web property.'),
        'selfLink?': type('string').describe('Link for this web property.'),
        'starred?': type('boolean').describe(
          'Indicates whether this web property is starred or not.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was last modified.'),
        'websiteUrl?': type('string').describe('Website url for this web property.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'childLink?': type({
          'href?': type('string').describe(
            'Link to the list of views (profiles) for this web property.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#profiles".',
          ),
        }).describe(
          'Child link for this web property. Points to the list of views (profiles) for this web property.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was created.'),
        'dataRetentionResetOnNewActivity?': type('boolean').describe(
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
        ),
        'dataRetentionTtl?': type('string').describe(
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
        ),
        'defaultProfileId?': type('string').describe('Default view (profile) ID.'),
        'id?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
        'industryVertical?': type('string').describe(
          'The industry vertical/category selected for this web property.',
        ),
        'internalWebPropertyId?': type('string').describe('Internal ID for this web property.'),
        'kind?': type('string').describe('Resource type for Analytics WebProperty.'),
        'level?': type('string').describe(
          'Level for this web property. Possible values are STANDARD or PREMIUM.',
        ),
        'name?': type('string').describe('Name of this web property.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account for this web property.'),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#account".',
          ),
        }).describe(
          'Parent link for this web property. Points to the account to which this web property belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
          ),
        }).describe('Permissions the user has for this web property.'),
        'profileCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('View (Profile) count for this web property.'),
        'selfLink?': type('string').describe('Link for this web property.'),
        'starred?': type('boolean').describe(
          'Indicates whether this web property is starred or not.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was last modified.'),
        'websiteUrl?': type('string').describe('Website url for this web property.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'childLink?': type({
          'href?': type('string').describe(
            'Link to the list of views (profiles) for this web property.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#profiles".',
          ),
        }).describe(
          'Child link for this web property. Points to the list of views (profiles) for this web property.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was created.'),
        'dataRetentionResetOnNewActivity?': type('boolean').describe(
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
        ),
        'dataRetentionTtl?': type('string').describe(
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
        ),
        'defaultProfileId?': type('string').describe('Default view (profile) ID.'),
        'id?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
        'industryVertical?': type('string').describe(
          'The industry vertical/category selected for this web property.',
        ),
        'internalWebPropertyId?': type('string').describe('Internal ID for this web property.'),
        'kind?': type('string').describe('Resource type for Analytics WebProperty.'),
        'level?': type('string').describe(
          'Level for this web property. Possible values are STANDARD or PREMIUM.',
        ),
        'name?': type('string').describe('Name of this web property.'),
        'parentLink?': type({
          'href?': type('string').describe('Link to the account for this web property.'),
          'type?': type('string').describe(
            'Type of the parent link. Its value is "analytics#account".',
          ),
        }).describe(
          'Parent link for this web property. Points to the account to which this web property belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
          ),
        }).describe('Permissions the user has for this web property.'),
        'profileCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('View (Profile) count for this web property.'),
        'selfLink?': type('string').describe('Link for this web property.'),
        'starred?': type('boolean').describe(
          'Indicates whether this web property is starred or not.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this web property was last modified.'),
        'websiteUrl?': type('string').describe('Website url for this web property.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          customDataSourceId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'customDataImportUids?': type('string[]').describe('A list of upload UIDs.'),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          customDataSourceId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'max-results?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          'start-index?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          customDataSourceId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          customDataSourceId: type('string'),
          uploadId: type('string'),
          'alt?': type("'json'"),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom dimension is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom dimension was created.'),
        'id?': type('string').describe('Custom dimension ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom dimension.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
        ),
        'name?': type('string').describe('Name of the custom dimension.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom dimension belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
        ),
        'scope?': type('string').describe(
          'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
        ),
        'selfLink?': type('string').describe('Link for the custom dimension'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom dimension was last modified.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        customDimensionId: type('string'),
        'alt?': type("'json'"),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        customDimensionId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'ignoreCustomDataSourceLinks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom dimension is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom dimension was created.'),
        'id?': type('string').describe('Custom dimension ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom dimension.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
        ),
        'name?': type('string').describe('Name of the custom dimension.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom dimension belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
        ),
        'scope?': type('string').describe(
          'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
        ),
        'selfLink?': type('string').describe('Link for the custom dimension'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom dimension was last modified.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        customDimensionId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'ignoreCustomDataSourceLinks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom dimension is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom dimension was created.'),
        'id?': type('string').describe('Custom dimension ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom dimension.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
        ),
        'name?': type('string').describe('Name of the custom dimension.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom dimension belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
        ),
        'scope?': type('string').describe(
          'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
        ),
        'selfLink?': type('string').describe('Link for the custom dimension'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom dimension was last modified.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom metric is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was created.'),
        'id?': type('string').describe('Custom metric ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom metric.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
        ),
        'max_value?': type('string').describe('Max value of custom metric.'),
        'min_value?': type('string').describe('Min value of custom metric.'),
        'name?': type('string').describe('Name of the custom metric.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom metric belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
        ),
        'scope?': type('string').describe('Scope of the custom metric: HIT or PRODUCT.'),
        'selfLink?': type('string').describe('Link for the custom metric'),
        'type?': type('string').describe('Data type of custom metric.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was last modified.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        customMetricId: type('string'),
        'alt?': type("'json'"),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        customMetricId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'ignoreCustomDataSourceLinks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom metric is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was created.'),
        'id?': type('string').describe('Custom metric ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom metric.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
        ),
        'max_value?': type('string').describe('Max value of custom metric.'),
        'min_value?': type('string').describe('Min value of custom metric.'),
        'name?': type('string').describe('Name of the custom metric.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom metric belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
        ),
        'scope?': type('string').describe('Scope of the custom metric: HIT or PRODUCT.'),
        'selfLink?': type('string').describe('Link for the custom metric'),
        'type?': type('string').describe('Data type of custom metric.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was last modified.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        customMetricId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'ignoreCustomDataSourceLinks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'active?': type('boolean').describe(
          'Boolean indicating whether the custom metric is active.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was created.'),
        'id?': type('string').describe('Custom metric ID.'),
        'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Index of the custom metric.',
        ),
        'kind?': type('string').describe(
          'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
        ),
        'max_value?': type('string').describe('Max value of custom metric.'),
        'min_value?': type('string').describe('Min value of custom metric.'),
        'name?': type('string').describe('Name of the custom metric.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the property to which the custom metric belongs.',
          ),
          'type?': type('string').describe(
            'Type of the parent link. Set to "analytics#webproperty".',
          ),
        }).describe(
          'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
        ),
        'scope?': type('string').describe('Scope of the custom metric: HIT or PRODUCT.'),
        'selfLink?': type('string').describe('Link for the custom metric'),
        'type?': type('string').describe('Data type of custom metric.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the custom metric was last modified.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'adWordsAccounts?': type(AdWordsAccountSchema)
          .array()
          .describe(
            'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
          ),
        'entity?': type({ 'webPropertyRef?': WebPropertyRefSchema }).describe(
          'Web property being linked.',
        ),
        'id?': type('string').describe('Entity Google Ads link ID'),
        'kind?': type('string').describe('Resource type for entity Google Ads link.'),
        'name?': type('string').describe(
          'Name of the link. This field is required when creating a Google Ads link.',
        ),
        'profileIds?': type('string[]').describe(
          'IDs of linked Views (Profiles) represented as strings.',
        ),
        'selfLink?': type('string').describe(
          'URL link for this Google Analytics - Google Ads link.',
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          webPropertyAdWordsLinkId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          webPropertyAdWordsLinkId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'adWordsAccounts?': type(AdWordsAccountSchema)
            .array()
            .describe(
              'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
            ),
          'entity?': type({ 'webPropertyRef?': WebPropertyRefSchema }).describe(
            'Web property being linked.',
          ),
          'id?': type('string').describe('Entity Google Ads link ID'),
          'kind?': type('string').describe('Resource type for entity Google Ads link.'),
          'name?': type('string').describe(
            'Name of the link. This field is required when creating a Google Ads link.',
          ),
          'profileIds?': type('string[]').describe(
            'IDs of linked Views (Profiles) represented as strings.',
          ),
          'selfLink?': type('string').describe(
            'URL link for this Google Analytics - Google Ads link.',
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          webPropertyAdWordsLinkId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          webPropertyAdWordsLinkId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'adWordsAccounts?': type(AdWordsAccountSchema)
            .array()
            .describe(
              'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
            ),
          'entity?': type({ 'webPropertyRef?': WebPropertyRefSchema }).describe(
            'Web property being linked.',
          ),
          'id?': type('string').describe('Entity Google Ads link ID'),
          'kind?': type('string').describe('Resource type for entity Google Ads link.'),
          'name?': type('string').describe(
            'Name of the link. This field is required when creating a Google Ads link.',
          ),
          'profileIds?': type('string[]').describe(
            'IDs of linked Views (Profiles) represented as strings.',
          ),
          'selfLink?': type('string').describe(
            'URL link for this Google Analytics - Google Ads link.',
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema,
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        linkId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema,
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        linkId: type('string'),
        'alt?': type("'json'"),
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
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles',
      tags: ['management'],
      description: 'Lists views (profiles) to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'botFilteringEnabled?': type('boolean').describe(
          'Indicates whether bot filtering is enabled for this view (profile).',
        ),
        'childLink?': type({
          'href?': type('string').describe('Link to the list of goals for this view (profile).'),
          'type?': type('string').describe('Value is "analytics#goals".'),
        }).describe(
          'Child link for this view (profile). Points to the list of goals for this view (profile).',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was created.'),
        'currency?': type('string').describe(
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
        ),
        'defaultPage?': type('string').describe('Default page for this view (profile).'),
        'eCommerceTracking?': type('boolean').describe(
          'Indicates whether ecommerce tracking is enabled for this view (profile).',
        ),
        'enhancedECommerceTracking?': type('boolean').describe(
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
        ),
        'excludeQueryParameters?': type('string').describe(
          'The query parameters that are excluded from this view (profile).',
        ),
        'id?': type('string').describe('View (Profile) ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this view (profile) belongs.',
        ),
        'kind?': type('string').describe('Resource type for Analytics view (profile).'),
        'name?': type('string').describe('Name of this view (profile).'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the web property to which this view (profile) belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#webproperty".'),
        }).describe(
          'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
          ),
        }).describe('Permissions the user has for this view (profile).'),
        'selfLink?': type('string').describe('Link for this view (profile).'),
        'siteSearchCategoryParameters?': type('string').describe(
          'Site search category parameters for this view (profile).',
        ),
        'siteSearchQueryParameters?': type('string').describe(
          'The site search query parameters for this view (profile).',
        ),
        'starred?': type('boolean').describe(
          'Indicates whether this view (profile) is starred or not.',
        ),
        'stripSiteSearchCategoryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
        ),
        'stripSiteSearchQueryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
        ),
        'timezone?': type('string').describe(
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
        ),
        'type?': type('string').describe('View (Profile) type. Supported types: WEB or APP.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was last modified.'),
        'websiteUrl?': type('string').describe('Website URL for this view (profile).'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'botFilteringEnabled?': type('boolean').describe(
          'Indicates whether bot filtering is enabled for this view (profile).',
        ),
        'childLink?': type({
          'href?': type('string').describe('Link to the list of goals for this view (profile).'),
          'type?': type('string').describe('Value is "analytics#goals".'),
        }).describe(
          'Child link for this view (profile). Points to the list of goals for this view (profile).',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was created.'),
        'currency?': type('string').describe(
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
        ),
        'defaultPage?': type('string').describe('Default page for this view (profile).'),
        'eCommerceTracking?': type('boolean').describe(
          'Indicates whether ecommerce tracking is enabled for this view (profile).',
        ),
        'enhancedECommerceTracking?': type('boolean').describe(
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
        ),
        'excludeQueryParameters?': type('string').describe(
          'The query parameters that are excluded from this view (profile).',
        ),
        'id?': type('string').describe('View (Profile) ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this view (profile) belongs.',
        ),
        'kind?': type('string').describe('Resource type for Analytics view (profile).'),
        'name?': type('string').describe('Name of this view (profile).'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the web property to which this view (profile) belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#webproperty".'),
        }).describe(
          'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
          ),
        }).describe('Permissions the user has for this view (profile).'),
        'selfLink?': type('string').describe('Link for this view (profile).'),
        'siteSearchCategoryParameters?': type('string').describe(
          'Site search category parameters for this view (profile).',
        ),
        'siteSearchQueryParameters?': type('string').describe(
          'The site search query parameters for this view (profile).',
        ),
        'starred?': type('boolean').describe(
          'Indicates whether this view (profile) is starred or not.',
        ),
        'stripSiteSearchCategoryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
        ),
        'stripSiteSearchQueryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
        ),
        'timezone?': type('string').describe(
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
        ),
        'type?': type('string').describe('View (Profile) type. Supported types: WEB or APP.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was last modified.'),
        'websiteUrl?': type('string').describe('Website URL for this view (profile).'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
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
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: oc
    .route({
      method: 'PATCH',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}',
      tags: ['management'],
      description: 'Updates an existing view (profile). This method supports patch semantics.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'botFilteringEnabled?': type('boolean').describe(
          'Indicates whether bot filtering is enabled for this view (profile).',
        ),
        'childLink?': type({
          'href?': type('string').describe('Link to the list of goals for this view (profile).'),
          'type?': type('string').describe('Value is "analytics#goals".'),
        }).describe(
          'Child link for this view (profile). Points to the list of goals for this view (profile).',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was created.'),
        'currency?': type('string').describe(
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
        ),
        'defaultPage?': type('string').describe('Default page for this view (profile).'),
        'eCommerceTracking?': type('boolean').describe(
          'Indicates whether ecommerce tracking is enabled for this view (profile).',
        ),
        'enhancedECommerceTracking?': type('boolean').describe(
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
        ),
        'excludeQueryParameters?': type('string').describe(
          'The query parameters that are excluded from this view (profile).',
        ),
        'id?': type('string').describe('View (Profile) ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this view (profile) belongs.',
        ),
        'kind?': type('string').describe('Resource type for Analytics view (profile).'),
        'name?': type('string').describe('Name of this view (profile).'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the web property to which this view (profile) belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#webproperty".'),
        }).describe(
          'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
        ),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
          ),
        }).describe('Permissions the user has for this view (profile).'),
        'selfLink?': type('string').describe('Link for this view (profile).'),
        'siteSearchCategoryParameters?': type('string').describe(
          'Site search category parameters for this view (profile).',
        ),
        'siteSearchQueryParameters?': type('string').describe(
          'The site search query parameters for this view (profile).',
        ),
        'starred?': type('boolean').describe(
          'Indicates whether this view (profile) is starred or not.',
        ),
        'stripSiteSearchCategoryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
        ),
        'stripSiteSearchQueryParameters?': type('boolean').describe(
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
        ),
        'timezone?': type('string').describe(
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
        ),
        'type?': type('string').describe('View (Profile) type. Supported types: WEB or APP.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this view (profile) was last modified.'),
        'websiteUrl?': type('string').describe('Website URL for this view (profile).'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema,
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        linkId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'entity?': type({
          'accountRef?': AccountRefSchema.describe('Account for this link.'),
          'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
          'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
        }).describe(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
        'id?': type('string').describe('Entity user link ID'),
        'kind?': type('string').describe('Resource type for entity user link.'),
        'permissions?': type({
          'effective?': type('string[]').describe(
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          ),
          'local?': type('string[]').describe(
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          ),
        }).describe('Permissions the user has for this entity.'),
        'selfLink?': type('string').describe('Self link for this resource.'),
        'userRef?': UserRefSchema,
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          linkId: type('string'),
          'alt?': type("'json'"),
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
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/profiles/{profileId}/experiments',
      tags: ['management'],
      description: 'Lists experiments to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the experiment was created. This field is read-only.'),
        'description?': type('string').describe('Notes about this experiment.'),
        'editableInGaUi?': type('boolean').describe(
          'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
        ),
        'equalWeighting?': type('boolean').describe(
          'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
        ),
        'id?': type('string').describe(
          'Experiment ID. Required for patch and update. Disallowed for create.',
        ),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this experiment belongs. This field is read-only.',
        ),
        'kind?': type('string').describe(
          'Resource type for an Analytics experiment. This field is read-only.',
        ),
        'minimumExperimentLengthInDays?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
        ),
        'name?': type('string').describe(
          'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
        ),
        'objectiveMetric?': type('string').describe(
          'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
        ),
        'optimizationType?': type('string').describe(
          'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
        ),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the view (profile) to which this experiment belongs. This field is read-only.',
          ),
          'type?': type('string').describe(
            'Value is "analytics#profile". This field is read-only.',
          ),
        }).describe(
          'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
        ),
        'reasonExperimentEnded?': type('string').describe(
          'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
        ),
        'rewriteVariationUrlsAsOriginal?': type('boolean').describe(
          'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
        ),
        'selfLink?': type('string').describe('Link for this experiment. This field is read-only.'),
        'servingFramework?': type('string').describe(
          'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
        ),
        'snippet?': type('string').describe(
          'The snippet of code to include on the control page(s). This field is read-only.',
        ),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
        ),
        'status?': type('string').describe(
          'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
        ),
        'trafficCoverage?': type('number').describe(
          'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time the experiment was last modified. This field is read-only.'),
        'variations?': type(
          type({
            'name?': type('string').describe(
              'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
            ),
            'status?': type('string').describe(
              'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
            ),
            'url?': type('string').describe(
              'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
            ),
            'weight?': type('number').describe(
              'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
            ),
            'won?': type('boolean').describe(
              'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
            ),
          }),
        )
          .array()
          .describe(
            'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
          ),
        'winnerConfidenceLevel?': type('number').describe(
          'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
        ),
        'winnerFound?': type('boolean').describe(
          'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          experimentId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          experimentId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the experiment was created. This field is read-only.'),
          'description?': type('string').describe('Notes about this experiment.'),
          'editableInGaUi?': type('boolean').describe(
            'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
          ),
          'endTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
          ),
          'equalWeighting?': type('boolean').describe(
            'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
          ),
          'id?': type('string').describe(
            'Experiment ID. Required for patch and update. Disallowed for create.',
          ),
          'internalWebPropertyId?': type('string').describe(
            'Internal ID for the web property to which this experiment belongs. This field is read-only.',
          ),
          'kind?': type('string').describe(
            'Resource type for an Analytics experiment. This field is read-only.',
          ),
          'minimumExperimentLengthInDays?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'name?': type('string').describe(
            'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
          ),
          'objectiveMetric?': type('string').describe(
            'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
          ),
          'optimizationType?': type('string').describe(
            'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
          ),
          'parentLink?': type({
            'href?': type('string').describe(
              'Link to the view (profile) to which this experiment belongs. This field is read-only.',
            ),
            'type?': type('string').describe(
              'Value is "analytics#profile". This field is read-only.',
            ),
          }).describe(
            'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
          ),
          'reasonExperimentEnded?': type('string').describe(
            'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
          ),
          'rewriteVariationUrlsAsOriginal?': type('boolean').describe(
            'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'selfLink?': type('string').describe(
            'Link for this experiment. This field is read-only.',
          ),
          'servingFramework?': type('string').describe(
            'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
          ),
          'snippet?': type('string').describe(
            'The snippet of code to include on the control page(s). This field is read-only.',
          ),
          'startTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
          ),
          'status?': type('string').describe(
            'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
          ),
          'trafficCoverage?': type('number').describe(
            'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the experiment was last modified. This field is read-only.'),
          'variations?': type(
            type({
              'name?': type('string').describe(
                'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
              ),
              'status?': type('string').describe(
                'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
              ),
              'url?': type('string').describe(
                'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
              ),
              'weight?': type('number').describe(
                'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
              ),
              'won?': type('boolean').describe(
                'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
              ),
            }),
          )
            .array()
            .describe(
              'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
            ),
          'winnerConfidenceLevel?': type('number').describe(
            'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'winnerFound?': type('boolean').describe(
            'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          experimentId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          experimentId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the experiment was created. This field is read-only.'),
          'description?': type('string').describe('Notes about this experiment.'),
          'editableInGaUi?': type('boolean').describe(
            'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
          ),
          'endTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
          ),
          'equalWeighting?': type('boolean').describe(
            'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
          ),
          'id?': type('string').describe(
            'Experiment ID. Required for patch and update. Disallowed for create.',
          ),
          'internalWebPropertyId?': type('string').describe(
            'Internal ID for the web property to which this experiment belongs. This field is read-only.',
          ),
          'kind?': type('string').describe(
            'Resource type for an Analytics experiment. This field is read-only.',
          ),
          'minimumExperimentLengthInDays?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe(
            'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'name?': type('string').describe(
            'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
          ),
          'objectiveMetric?': type('string').describe(
            'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
          ),
          'optimizationType?': type('string').describe(
            'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
          ),
          'parentLink?': type({
            'href?': type('string').describe(
              'Link to the view (profile) to which this experiment belongs. This field is read-only.',
            ),
            'type?': type('string').describe(
              'Value is "analytics#profile". This field is read-only.',
            ),
          }).describe(
            'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
          ),
          'reasonExperimentEnded?': type('string').describe(
            'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
          ),
          'rewriteVariationUrlsAsOriginal?': type('boolean').describe(
            'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'selfLink?': type('string').describe(
            'Link for this experiment. This field is read-only.',
          ),
          'servingFramework?': type('string').describe(
            'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
          ),
          'snippet?': type('string').describe(
            'The snippet of code to include on the control page(s). This field is read-only.',
          ),
          'startTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
          ),
          'status?': type('string').describe(
            'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
          ),
          'trafficCoverage?': type('number').describe(
            'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time the experiment was last modified. This field is read-only.'),
          'variations?': type(
            type({
              'name?': type('string').describe(
                'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
              ),
              'status?': type('string').describe(
                'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
              ),
              'url?': type('string').describe(
                'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
              ),
              'weight?': type('number').describe(
                'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
              ),
              'won?': type('boolean').describe(
                'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
              ),
            }),
          )
            .array()
            .describe(
              'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
            ),
          'winnerConfidenceLevel?': type('number').describe(
            'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
          ),
          'winnerFound?': type('boolean').describe(
            'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'active?': type('boolean').describe('Determines whether this goal is active.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was created.'),
        'eventDetails?': type({
          'eventConditions?': type(
            type({
              'comparisonType?': type('string').describe(
                'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
              ),
              'comparisonValue?': type('string').describe('Value used for this comparison.'),
              'expression?': type('string').describe('Expression used for this match.'),
              'matchType?': type('string').describe(
                'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
              ),
              'type?': type('string').describe(
                'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
              ),
            }),
          )
            .array()
            .describe('List of event conditions.'),
          'useEventValue?': type('boolean').describe(
            'Determines if the event value should be used as the value for this goal.',
          ),
        }).describe('Details for the goal of the type EVENT.'),
        'id?': type('string').describe('Goal ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this goal belongs.',
        ),
        'kind?': type('string').describe('Resource type for an Analytics goal.'),
        'name?': type('string').describe('Goal name.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the view (profile) to which this goal belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#profile".'),
        }).describe(
          'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
        ),
        'selfLink?': type('string').describe('Link for this goal.'),
        'type?': type('string').describe(
          'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was last modified.'),
        'urlDestinationDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Determines if the goal URL must exactly match the capitalization of visited URLs.',
          ),
          'firstStepRequired?': type('boolean').describe(
            'Determines if the first step in this goal is required.',
          ),
          'matchType?': type('string').describe(
            'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
          ),
          'steps?': type(
            type({
              'name?': type('string').describe('Step name.'),
              'number?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Step number.'),
              'url?': type('string').describe('URL for this step.'),
            }),
          )
            .array()
            .describe('List of steps configured for this goal funnel.'),
          'url?': type('string').describe('URL for this goal.'),
        }).describe('Details for the goal of the type URL_DESTINATION.'),
        'value?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Goal value.'),
        'visitNumPagesDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_NUM_PAGES.'),
        'visitTimeOnSiteDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_TIME_ON_SITE.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        goalId: type('string'),
        'alt?': type("'json'"),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        goalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'active?': type('boolean').describe('Determines whether this goal is active.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was created.'),
        'eventDetails?': type({
          'eventConditions?': type(
            type({
              'comparisonType?': type('string').describe(
                'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
              ),
              'comparisonValue?': type('string').describe('Value used for this comparison.'),
              'expression?': type('string').describe('Expression used for this match.'),
              'matchType?': type('string').describe(
                'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
              ),
              'type?': type('string').describe(
                'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
              ),
            }),
          )
            .array()
            .describe('List of event conditions.'),
          'useEventValue?': type('boolean').describe(
            'Determines if the event value should be used as the value for this goal.',
          ),
        }).describe('Details for the goal of the type EVENT.'),
        'id?': type('string').describe('Goal ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this goal belongs.',
        ),
        'kind?': type('string').describe('Resource type for an Analytics goal.'),
        'name?': type('string').describe('Goal name.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the view (profile) to which this goal belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#profile".'),
        }).describe(
          'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
        ),
        'selfLink?': type('string').describe('Link for this goal.'),
        'type?': type('string').describe(
          'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was last modified.'),
        'urlDestinationDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Determines if the goal URL must exactly match the capitalization of visited URLs.',
          ),
          'firstStepRequired?': type('boolean').describe(
            'Determines if the first step in this goal is required.',
          ),
          'matchType?': type('string').describe(
            'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
          ),
          'steps?': type(
            type({
              'name?': type('string').describe('Step name.'),
              'number?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Step number.'),
              'url?': type('string').describe('URL for this step.'),
            }),
          )
            .array()
            .describe('List of steps configured for this goal funnel.'),
          'url?': type('string').describe('URL for this goal.'),
        }).describe('Details for the goal of the type URL_DESTINATION.'),
        'value?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Goal value.'),
        'visitNumPagesDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_NUM_PAGES.'),
        'visitTimeOnSiteDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_TIME_ON_SITE.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        goalId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'active?': type('boolean').describe('Determines whether this goal is active.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was created.'),
        'eventDetails?': type({
          'eventConditions?': type(
            type({
              'comparisonType?': type('string').describe(
                'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
              ),
              'comparisonValue?': type('string').describe('Value used for this comparison.'),
              'expression?': type('string').describe('Expression used for this match.'),
              'matchType?': type('string').describe(
                'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
              ),
              'type?': type('string').describe(
                'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
              ),
            }),
          )
            .array()
            .describe('List of event conditions.'),
          'useEventValue?': type('boolean').describe(
            'Determines if the event value should be used as the value for this goal.',
          ),
        }).describe('Details for the goal of the type EVENT.'),
        'id?': type('string').describe('Goal ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this goal belongs.',
        ),
        'kind?': type('string').describe('Resource type for an Analytics goal.'),
        'name?': type('string').describe('Goal name.'),
        'parentLink?': type({
          'href?': type('string').describe(
            'Link to the view (profile) to which this goal belongs.',
          ),
          'type?': type('string').describe('Value is "analytics#profile".'),
        }).describe(
          'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
        ),
        'selfLink?': type('string').describe('Link for this goal.'),
        'type?': type('string').describe(
          'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this goal was last modified.'),
        'urlDestinationDetails?': type({
          'caseSensitive?': type('boolean').describe(
            'Determines if the goal URL must exactly match the capitalization of visited URLs.',
          ),
          'firstStepRequired?': type('boolean').describe(
            'Determines if the first step in this goal is required.',
          ),
          'matchType?': type('string').describe(
            'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
          ),
          'steps?': type(
            type({
              'name?': type('string').describe('Step name.'),
              'number?': type(
                'number.integer >= -2147483648 & number.integer <= 2147483647',
              ).describe('Step number.'),
              'url?': type('string').describe('URL for this step.'),
            }),
          )
            .array()
            .describe('List of steps configured for this goal funnel.'),
          'url?': type('string').describe('URL for this goal.'),
        }).describe('Details for the goal of the type URL_DESTINATION.'),
        'value?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Goal value.'),
        'visitNumPagesDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_NUM_PAGES.'),
        'visitTimeOnSiteDetails?': type({
          'comparisonType?': type('string').describe(
            'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
          ),
          'comparisonValue?': type('string').describe('Value used for this comparison.'),
        }).describe('Details for the goal of the type VISIT_TIME_ON_SITE.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'filterRef?': FilterRefSchema,
        'id?': type('string').describe('Profile filter link ID.'),
        'kind?': type('string').describe('Resource type for Analytics filter.'),
        'profileRef?': ProfileRefSchema,
        'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
        ),
        'selfLink?': type('string').describe('Link for this profile filter link.'),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          linkId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          linkId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'filterRef?': FilterRefSchema,
          'id?': type('string').describe('Profile filter link ID.'),
          'kind?': type('string').describe('Resource type for Analytics filter.'),
          'profileRef?': ProfileRefSchema,
          'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
          ),
          'selfLink?': type('string').describe('Link for this profile filter link.'),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          linkId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          linkId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'filterRef?': FilterRefSchema,
          'id?': type('string').describe('Profile filter link ID.'),
          'kind?': type('string').describe('Resource type for Analytics filter.'),
          'profileRef?': ProfileRefSchema,
          'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
          ),
          'selfLink?': type('string').describe('Link for this profile filter link.'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        profileId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'cloudStorageDownloadDetails?': type({
          'bucketId?': type('string').describe('Id of the bucket the file object is stored in.'),
          'objectId?': type('string').describe('Id of the file object containing the report data.'),
        }).describe('Download details for a file stored in Google Cloud Storage.'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this unsampled report was created.'),
        'dimensions?': type('string').describe('The dimensions for the unsampled report.'),
        'downloadType?': type('string').describe(
          'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
        ),
        'driveDownloadDetails?': type({
          'documentId?': type('string').describe(
            'Id of the document/file containing the report data.',
          ),
        }).describe('Download details for a file stored in Google Drive.'),
        'end-date?': type('string').describe('The end date for the unsampled report.'),
        'filters?': type('string').describe('The filters for the unsampled report.'),
        'id?': type('string').describe('Unsampled report ID.'),
        'kind?': type('string').describe('Resource type for an Analytics unsampled report.'),
        'metrics?': type('string').describe('The metrics for the unsampled report.'),
        'segment?': type('string').describe('The segment for the unsampled report.'),
        'selfLink?': type('string').describe('Link for this unsampled report.'),
        'start-date?': type('string').describe('The start date for the unsampled report.'),
        'status?': type('string').describe(
          'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
        ),
        'title?': type('string').describe('Title of the unsampled report.'),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this unsampled report was last modified.'),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          unsampledReportId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          profileId: type('string'),
          unsampledReportId: type('string'),
          'alt?': type("'json'"),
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
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences: oc
    .route({
      method: 'GET',
      path: '/management/accounts/{accountId}/webproperties/{webPropertyId}/remarketingAudiences',
      tags: ['management'],
      description: 'Lists remarketing audiences to which the user has access.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'type?': type('string'),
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
      type({
        accountId: type('string'),
        webPropertyId: type('string'),
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'audienceDefinition?': type({
          'includeConditions?': IncludeConditionsSchema.describe(
            'Defines the conditions to include users to the audience.',
          ),
        }).describe(
          'The simple audience definition that will cause a user to be added to an audience.',
        ),
        'audienceType?': type('string').describe(
          'The type of audience, either SIMPLE or STATE_BASED.',
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this remarketing audience was created.'),
        'description?': type('string').describe('The description of this remarketing audience.'),
        'id?': type('string').describe('Remarketing Audience ID.'),
        'internalWebPropertyId?': type('string').describe(
          'Internal ID for the web property to which this remarketing audience belongs.',
        ),
        'kind?': type('string').describe('Collection type.'),
        'linkedAdAccounts?': type(LinkedForeignAccountSchema)
          .array()
          .describe(
            'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
          ),
        'linkedViews?': type('string[]').describe(
          'The views (profiles) that this remarketing audience is linked to.',
        ),
        'name?': type('string').describe('The name of this remarketing audience.'),
        'stateBasedAudienceDefinition?': type({
          'excludeConditions?': type({
            'exclusionDuration?': type('string').describe(
              'Whether to make the exclusion TEMPORARY or PERMANENT.',
            ),
            'segment?': type('string').describe(
              'The segment condition that will cause a user to be removed from an audience.',
            ),
          }).describe('Defines the conditions to exclude users from the audience.'),
          'includeConditions?': IncludeConditionsSchema.describe(
            'Defines the conditions to include users to the audience.',
          ),
        }).describe(
          'A state based audience definition that will cause a user to be added or removed from an audience.',
        ),
        'updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Time this remarketing audience was last modified.'),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          remarketingAudienceId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          remarketingAudienceId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'audienceDefinition?': type({
            'includeConditions?': IncludeConditionsSchema.describe(
              'Defines the conditions to include users to the audience.',
            ),
          }).describe(
            'The simple audience definition that will cause a user to be added to an audience.',
          ),
          'audienceType?': type('string').describe(
            'The type of audience, either SIMPLE or STATE_BASED.',
          ),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this remarketing audience was created.'),
          'description?': type('string').describe('The description of this remarketing audience.'),
          'id?': type('string').describe('Remarketing Audience ID.'),
          'internalWebPropertyId?': type('string').describe(
            'Internal ID for the web property to which this remarketing audience belongs.',
          ),
          'kind?': type('string').describe('Collection type.'),
          'linkedAdAccounts?': type(LinkedForeignAccountSchema)
            .array()
            .describe(
              'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
            ),
          'linkedViews?': type('string[]').describe(
            'The views (profiles) that this remarketing audience is linked to.',
          ),
          'name?': type('string').describe('The name of this remarketing audience.'),
          'stateBasedAudienceDefinition?': type({
            'excludeConditions?': type({
              'exclusionDuration?': type('string').describe(
                'Whether to make the exclusion TEMPORARY or PERMANENT.',
              ),
              'segment?': type('string').describe(
                'The segment condition that will cause a user to be removed from an audience.',
              ),
            }).describe('Defines the conditions to exclude users from the audience.'),
            'includeConditions?': IncludeConditionsSchema.describe(
              'Defines the conditions to include users to the audience.',
            ),
          }).describe(
            'A state based audience definition that will cause a user to be added or removed from an audience.',
          ),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this remarketing audience was last modified.'),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          remarketingAudienceId: type('string'),
          'alt?': type("'json'"),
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
        type({
          accountId: type('string'),
          webPropertyId: type('string'),
          remarketingAudienceId: type('string'),
          'alt?': type("'json'"),
          'fields?': type('string'),
          'key?': type('string'),
          'oauth_token?': type('string'),
          'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'quotaUser?': type('string'),
          'userIp?': type('string'),
          'audienceDefinition?': type({
            'includeConditions?': IncludeConditionsSchema.describe(
              'Defines the conditions to include users to the audience.',
            ),
          }).describe(
            'The simple audience definition that will cause a user to be added to an audience.',
          ),
          'audienceType?': type('string').describe(
            'The type of audience, either SIMPLE or STATE_BASED.',
          ),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this remarketing audience was created.'),
          'description?': type('string').describe('The description of this remarketing audience.'),
          'id?': type('string').describe('Remarketing Audience ID.'),
          'internalWebPropertyId?': type('string').describe(
            'Internal ID for the web property to which this remarketing audience belongs.',
          ),
          'kind?': type('string').describe('Collection type.'),
          'linkedAdAccounts?': type(LinkedForeignAccountSchema)
            .array()
            .describe(
              'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
            ),
          'linkedViews?': type('string[]').describe(
            'The views (profiles) that this remarketing audience is linked to.',
          ),
          'name?': type('string').describe('The name of this remarketing audience.'),
          'stateBasedAudienceDefinition?': type({
            'excludeConditions?': type({
              'exclusionDuration?': type('string').describe(
                'Whether to make the exclusion TEMPORARY or PERMANENT.',
              ),
              'segment?': type('string').describe(
                'The segment condition that will cause a user to be removed from an audience.',
              ),
            }).describe('Defines the conditions to exclude users from the audience.'),
            'includeConditions?': IncludeConditionsSchema.describe(
              'Defines the conditions to include users to the audience.',
            ),
          }).describe(
            'A state based audience definition that will cause a user to be added or removed from an audience.',
          ),
          'updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time this remarketing audience was last modified.'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'clientId?': type('string'),
        'kind?': type('string'),
        'webPropertyId?': type('string'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        reportType: type('string'),
        'alt?': type("'json'"),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'account?': AccountSchema,
        'id?': type('string').describe('Account ticket ID used to access the account ticket.'),
        'kind?': type('string').describe('Resource type for account ticket.'),
        'profile?': ProfileSchema,
        'redirectUri?': type('string').describe(
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
        ),
        'webproperty?': WebpropertySchema,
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'accountName?': type('string'),
        'kind?': type('string').describe('Resource type for account ticket.'),
        'profileName?': type('string'),
        'timezone?': type('string'),
        'webpropertyName?': type('string'),
        'websiteUrl?': type('string'),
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
      type({
        'alt?': type("'json'"),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'userIp?': type('string'),
        'deletionRequestTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('This marks the point in time for which all user data before should be deleted'),
        'firebaseProjectId?': type('string').describe('Firebase Project Id'),
        'id?': type({
          'type?': type('string').describe('Type of user'),
          'userId?': type('string').describe("The User's id"),
        }).describe('User ID.'),
        'kind?': type('string').describe('Value is "analytics#userDeletionRequest".'),
        'propertyId?': type('string').describe('Property ID'),
        'webPropertyId?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
      }),
    )
    .output(UserDeletionRequestSchema),
}
