import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ids: z.string(),
        'start-date': z.string(),
        'end-date': z.string(),
        metrics: z.string(),
        dimensions: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        'include-empty-rows': z.stringbool().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        output: z.enum(['dataTable', 'json']).exactOptional(),
        samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
        segment: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ids: z.string(),
        'start-date': z.string(),
        'end-date': z.string(),
        metrics: z.string(),
        dimensions: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
        sort: z.string().exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ids: z.string(),
        metrics: z.string(),
        dimensions: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        entity: z
          .object({
            accountRef: AccountRefSchema.meta({
              description: 'Account for this link.',
            }).exactOptional(),
            profileRef: ProfileRefSchema.meta({
              description: 'View (Profile) for this link.',
            }).exactOptional(),
            webPropertyRef: WebPropertyRefSchema.meta({
              description: 'Web property for this link.',
            }).exactOptional(),
          })
          .meta({
            description:
              'Entity for this link. It can be an account, a web property, or a view (profile).',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Entity user link ID' }).exactOptional(),
        kind: z
          .string()
          .default('analytics#entityUserLink')
          .meta({ description: 'Resource type for entity user link.' })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                readOnly: true,
              })
              .exactOptional(),
            local: z
              .array(z.string())
              .meta({
                description:
                  'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this entity.' })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Self link for this resource.' }).exactOptional(),
        userRef: UserRefSchema.exactOptional(),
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
      z.object({
        accountId: z.string(),
        linkId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        entity: z
          .object({
            accountRef: AccountRefSchema.meta({
              description: 'Account for this link.',
            }).exactOptional(),
            profileRef: ProfileRefSchema.meta({
              description: 'View (Profile) for this link.',
            }).exactOptional(),
            webPropertyRef: WebPropertyRefSchema.meta({
              description: 'Web property for this link.',
            }).exactOptional(),
          })
          .meta({
            description:
              'Entity for this link. It can be an account, a web property, or a view (profile).',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Entity user link ID' }).exactOptional(),
        kind: z
          .string()
          .default('analytics#entityUserLink')
          .meta({ description: 'Resource type for entity user link.' })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                readOnly: true,
              })
              .exactOptional(),
            local: z
              .array(z.string())
              .meta({
                description:
                  'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this entity.' })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Self link for this resource.' }).exactOptional(),
        userRef: UserRefSchema.exactOptional(),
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
      z.object({
        accountId: z.string(),
        linkId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        advancedDetails: z
          .object({
            caseSensitive: z
              .boolean()
              .meta({ description: 'Indicates if the filter expressions are case sensitive.' })
              .exactOptional(),
            extractA: z
              .string()
              .meta({ description: 'Expression to extract from field A.' })
              .exactOptional(),
            extractB: z
              .string()
              .meta({ description: 'Expression to extract from field B.' })
              .exactOptional(),
            fieldA: z.string().meta({ description: 'Field A.' }).exactOptional(),
            fieldAIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            fieldARequired: z
              .boolean()
              .meta({ description: 'Indicates if field A is required to match.' })
              .exactOptional(),
            fieldB: z.string().meta({ description: 'Field B.' }).exactOptional(),
            fieldBIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            fieldBRequired: z
              .boolean()
              .meta({ description: 'Indicates if field B is required to match.' })
              .exactOptional(),
            outputConstructor: z
              .string()
              .meta({ description: 'Expression used to construct the output value.' })
              .exactOptional(),
            outputToField: z.string().meta({ description: 'Output field.' }).exactOptional(),
            outputToFieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            overrideOutputField: z
              .boolean()
              .meta({
                description:
                  'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type ADVANCED.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this filter was created.', readOnly: true })
          .exactOptional(),
        excludeDetails: FilterExpressionSchema.exactOptional(),
        id: z.string().meta({ description: 'Filter ID.' }).exactOptional(),
        includeDetails: FilterExpressionSchema.exactOptional(),
        kind: z
          .string()
          .default('analytics#filter')
          .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
          .exactOptional(),
        lowercaseDetails: z
          .object({
            field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
            fieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type LOWER.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this filter.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the account to which this filter belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#account')
              .meta({ description: 'Value is "analytics#account".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for this filter. Points to the account to which this filter belongs.',
          })
          .exactOptional(),
        searchAndReplaceDetails: z
          .object({
            caseSensitive: z
              .boolean()
              .meta({ description: 'Determines if the filter is case sensitive.' })
              .exactOptional(),
            field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
            fieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            replaceString: z
              .string()
              .meta({ description: 'Term to replace the search term with.' })
              .exactOptional(),
            searchString: z.string().meta({ description: 'Term to search.' }).exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type SEARCH_AND_REPLACE.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this filter.', readOnly: true })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this filter was last modified.', readOnly: true })
          .exactOptional(),
        uppercaseDetails: z
          .object({
            field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
            fieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type UPPER.' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        filterId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        filterId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        advancedDetails: z
          .object({
            caseSensitive: z
              .boolean()
              .meta({ description: 'Indicates if the filter expressions are case sensitive.' })
              .exactOptional(),
            extractA: z
              .string()
              .meta({ description: 'Expression to extract from field A.' })
              .exactOptional(),
            extractB: z
              .string()
              .meta({ description: 'Expression to extract from field B.' })
              .exactOptional(),
            fieldA: z.string().meta({ description: 'Field A.' }).exactOptional(),
            fieldAIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            fieldARequired: z
              .boolean()
              .meta({ description: 'Indicates if field A is required to match.' })
              .exactOptional(),
            fieldB: z.string().meta({ description: 'Field B.' }).exactOptional(),
            fieldBIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            fieldBRequired: z
              .boolean()
              .meta({ description: 'Indicates if field B is required to match.' })
              .exactOptional(),
            outputConstructor: z
              .string()
              .meta({ description: 'Expression used to construct the output value.' })
              .exactOptional(),
            outputToField: z.string().meta({ description: 'Output field.' }).exactOptional(),
            outputToFieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            overrideOutputField: z
              .boolean()
              .meta({
                description:
                  'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type ADVANCED.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this filter was created.', readOnly: true })
          .exactOptional(),
        excludeDetails: FilterExpressionSchema.exactOptional(),
        id: z.string().meta({ description: 'Filter ID.' }).exactOptional(),
        includeDetails: FilterExpressionSchema.exactOptional(),
        kind: z
          .string()
          .default('analytics#filter')
          .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
          .exactOptional(),
        lowercaseDetails: z
          .object({
            field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
            fieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type LOWER.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this filter.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the account to which this filter belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#account')
              .meta({ description: 'Value is "analytics#account".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for this filter. Points to the account to which this filter belongs.',
          })
          .exactOptional(),
        searchAndReplaceDetails: z
          .object({
            caseSensitive: z
              .boolean()
              .meta({ description: 'Determines if the filter is case sensitive.' })
              .exactOptional(),
            field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
            fieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            replaceString: z
              .string()
              .meta({ description: 'Term to replace the search term with.' })
              .exactOptional(),
            searchString: z.string().meta({ description: 'Term to search.' }).exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type SEARCH_AND_REPLACE.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this filter.', readOnly: true })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this filter was last modified.', readOnly: true })
          .exactOptional(),
        uppercaseDetails: z
          .object({
            field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
            fieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type UPPER.' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        filterId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        filterId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        advancedDetails: z
          .object({
            caseSensitive: z
              .boolean()
              .meta({ description: 'Indicates if the filter expressions are case sensitive.' })
              .exactOptional(),
            extractA: z
              .string()
              .meta({ description: 'Expression to extract from field A.' })
              .exactOptional(),
            extractB: z
              .string()
              .meta({ description: 'Expression to extract from field B.' })
              .exactOptional(),
            fieldA: z.string().meta({ description: 'Field A.' }).exactOptional(),
            fieldAIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            fieldARequired: z
              .boolean()
              .meta({ description: 'Indicates if field A is required to match.' })
              .exactOptional(),
            fieldB: z.string().meta({ description: 'Field B.' }).exactOptional(),
            fieldBIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            fieldBRequired: z
              .boolean()
              .meta({ description: 'Indicates if field B is required to match.' })
              .exactOptional(),
            outputConstructor: z
              .string()
              .meta({ description: 'Expression used to construct the output value.' })
              .exactOptional(),
            outputToField: z.string().meta({ description: 'Output field.' }).exactOptional(),
            outputToFieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            overrideOutputField: z
              .boolean()
              .meta({
                description:
                  'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type ADVANCED.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this filter was created.', readOnly: true })
          .exactOptional(),
        excludeDetails: FilterExpressionSchema.exactOptional(),
        id: z.string().meta({ description: 'Filter ID.' }).exactOptional(),
        includeDetails: FilterExpressionSchema.exactOptional(),
        kind: z
          .string()
          .default('analytics#filter')
          .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
          .exactOptional(),
        lowercaseDetails: z
          .object({
            field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
            fieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type LOWER.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this filter.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the account to which this filter belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#account')
              .meta({ description: 'Value is "analytics#account".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for this filter. Points to the account to which this filter belongs.',
          })
          .exactOptional(),
        searchAndReplaceDetails: z
          .object({
            caseSensitive: z
              .boolean()
              .meta({ description: 'Determines if the filter is case sensitive.' })
              .exactOptional(),
            field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
            fieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
            replaceString: z
              .string()
              .meta({ description: 'Term to replace the search term with.' })
              .exactOptional(),
            searchString: z.string().meta({ description: 'Term to search.' }).exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type SEARCH_AND_REPLACE.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this filter.', readOnly: true })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this filter was last modified.', readOnly: true })
          .exactOptional(),
        uppercaseDetails: z
          .object({
            field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
            fieldIndex: z
              .int32()
              .meta({
                description:
                  'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the filter of the type UPPER.' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        childLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the list of views (profiles) for this web property.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#profiles')
              .meta({ description: 'Type of the parent link. Its value is "analytics#profiles".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Child link for this web property. Points to the list of views (profiles) for this web property.',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this web property was created.', readOnly: true })
          .exactOptional(),
        dataRetentionResetOnNewActivity: z
          .boolean()
          .meta({
            description:
              'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
          })
          .exactOptional(),
        dataRetentionTtl: z
          .string()
          .meta({
            description:
              'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
          })
          .exactOptional(),
        defaultProfileId: z
          .string()
          .meta({ description: 'Default view (profile) ID.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Web property ID of the form UA-XXXXX-YY.' })
          .exactOptional(),
        industryVertical: z
          .string()
          .meta({ description: 'The industry vertical/category selected for this web property.' })
          .exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({ description: 'Internal ID for this web property.', readOnly: true })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#webproperty')
          .meta({ description: 'Resource type for Analytics WebProperty.', readOnly: true })
          .exactOptional(),
        level: z
          .string()
          .meta({
            description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this web property.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the account for this web property.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#account')
              .meta({ description: 'Type of the parent link. Its value is "analytics#account".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for this web property. Points to the account to which this web property belongs.',
          })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this web property.' })
          .exactOptional(),
        profileCount: z
          .int32()
          .meta({ description: 'View (Profile) count for this web property.', readOnly: true })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this web property.', readOnly: true })
          .exactOptional(),
        starred: z
          .boolean()
          .meta({ description: 'Indicates whether this web property is starred or not.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this web property was last modified.', readOnly: true })
          .exactOptional(),
        websiteUrl: z
          .string()
          .meta({ description: 'Website url for this web property.' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        childLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the list of views (profiles) for this web property.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#profiles')
              .meta({ description: 'Type of the parent link. Its value is "analytics#profiles".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Child link for this web property. Points to the list of views (profiles) for this web property.',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this web property was created.', readOnly: true })
          .exactOptional(),
        dataRetentionResetOnNewActivity: z
          .boolean()
          .meta({
            description:
              'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
          })
          .exactOptional(),
        dataRetentionTtl: z
          .string()
          .meta({
            description:
              'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
          })
          .exactOptional(),
        defaultProfileId: z
          .string()
          .meta({ description: 'Default view (profile) ID.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Web property ID of the form UA-XXXXX-YY.' })
          .exactOptional(),
        industryVertical: z
          .string()
          .meta({ description: 'The industry vertical/category selected for this web property.' })
          .exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({ description: 'Internal ID for this web property.', readOnly: true })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#webproperty')
          .meta({ description: 'Resource type for Analytics WebProperty.', readOnly: true })
          .exactOptional(),
        level: z
          .string()
          .meta({
            description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this web property.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the account for this web property.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#account')
              .meta({ description: 'Type of the parent link. Its value is "analytics#account".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for this web property. Points to the account to which this web property belongs.',
          })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this web property.' })
          .exactOptional(),
        profileCount: z
          .int32()
          .meta({ description: 'View (Profile) count for this web property.', readOnly: true })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this web property.', readOnly: true })
          .exactOptional(),
        starred: z
          .boolean()
          .meta({ description: 'Indicates whether this web property is starred or not.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this web property was last modified.', readOnly: true })
          .exactOptional(),
        websiteUrl: z
          .string()
          .meta({ description: 'Website url for this web property.' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        childLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the list of views (profiles) for this web property.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#profiles')
              .meta({ description: 'Type of the parent link. Its value is "analytics#profiles".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Child link for this web property. Points to the list of views (profiles) for this web property.',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this web property was created.', readOnly: true })
          .exactOptional(),
        dataRetentionResetOnNewActivity: z
          .boolean()
          .meta({
            description:
              'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
          })
          .exactOptional(),
        dataRetentionTtl: z
          .string()
          .meta({
            description:
              'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
          })
          .exactOptional(),
        defaultProfileId: z
          .string()
          .meta({ description: 'Default view (profile) ID.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Web property ID of the form UA-XXXXX-YY.' })
          .exactOptional(),
        industryVertical: z
          .string()
          .meta({ description: 'The industry vertical/category selected for this web property.' })
          .exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({ description: 'Internal ID for this web property.', readOnly: true })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#webproperty')
          .meta({ description: 'Resource type for Analytics WebProperty.', readOnly: true })
          .exactOptional(),
        level: z
          .string()
          .meta({
            description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this web property.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the account for this web property.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#account')
              .meta({ description: 'Type of the parent link. Its value is "analytics#account".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for this web property. Points to the account to which this web property belongs.',
          })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this web property.' })
          .exactOptional(),
        profileCount: z
          .int32()
          .meta({ description: 'View (Profile) count for this web property.', readOnly: true })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this web property.', readOnly: true })
          .exactOptional(),
        starred: z
          .boolean()
          .meta({ description: 'Indicates whether this web property is starred or not.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this web property was last modified.', readOnly: true })
          .exactOptional(),
        websiteUrl: z
          .string()
          .meta({ description: 'Website url for this web property.' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          customDataSourceId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          customDataImportUids: z
            .array(z.string())
            .meta({ description: 'A list of upload UIDs.' })
            .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          customDataSourceId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          'max-results': z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .exactOptional(),
          'start-index': z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          customDataSourceId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          customDataSourceId: z.string(),
          uploadId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Boolean indicating whether the custom dimension is active.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom dimension was created.', readOnly: true })
          .exactOptional(),
        id: z.string().meta({ description: 'Custom dimension ID.' }).exactOptional(),
        index: z
          .int32()
          .meta({ description: 'Index of the custom dimension.', readOnly: true })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#customDimension')
          .meta({
            description:
              'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the custom dimension.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the property to which the custom dimension belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#webproperty')
              .meta({ description: 'Type of the parent link. Set to "analytics#webproperty".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for the custom dimension', readOnly: true })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom dimension was last modified.', readOnly: true })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        customDimensionId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        customDimensionId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ignoreCustomDataSourceLinks: z.stringbool().exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Boolean indicating whether the custom dimension is active.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom dimension was created.', readOnly: true })
          .exactOptional(),
        id: z.string().meta({ description: 'Custom dimension ID.' }).exactOptional(),
        index: z
          .int32()
          .meta({ description: 'Index of the custom dimension.', readOnly: true })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#customDimension')
          .meta({
            description:
              'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the custom dimension.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the property to which the custom dimension belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#webproperty')
              .meta({ description: 'Type of the parent link. Set to "analytics#webproperty".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for the custom dimension', readOnly: true })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom dimension was last modified.', readOnly: true })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        customDimensionId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ignoreCustomDataSourceLinks: z.stringbool().exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Boolean indicating whether the custom dimension is active.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom dimension was created.', readOnly: true })
          .exactOptional(),
        id: z.string().meta({ description: 'Custom dimension ID.' }).exactOptional(),
        index: z
          .int32()
          .meta({ description: 'Index of the custom dimension.', readOnly: true })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#customDimension')
          .meta({
            description:
              'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
            readOnly: true,
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the custom dimension.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the property to which the custom dimension belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#webproperty')
              .meta({ description: 'Type of the parent link. Set to "analytics#webproperty".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for the custom dimension', readOnly: true })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom dimension was last modified.', readOnly: true })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Boolean indicating whether the custom metric is active.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom metric was created.', readOnly: true })
          .exactOptional(),
        id: z.string().meta({ description: 'Custom metric ID.' }).exactOptional(),
        index: z
          .int32()
          .meta({ description: 'Index of the custom metric.', readOnly: true })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#customMetric')
          .meta({
            description:
              'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
            readOnly: true,
          })
          .exactOptional(),
        max_value: z.string().meta({ description: 'Max value of custom metric.' }).exactOptional(),
        min_value: z.string().meta({ description: 'Min value of custom metric.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the custom metric.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the property to which the custom metric belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#webproperty')
              .meta({ description: 'Type of the parent link. Set to "analytics#webproperty".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Scope of the custom metric: HIT or PRODUCT.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for the custom metric', readOnly: true })
          .exactOptional(),
        type: z.string().meta({ description: 'Data type of custom metric.' }).exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom metric was last modified.', readOnly: true })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        customMetricId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        customMetricId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ignoreCustomDataSourceLinks: z.stringbool().exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Boolean indicating whether the custom metric is active.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom metric was created.', readOnly: true })
          .exactOptional(),
        id: z.string().meta({ description: 'Custom metric ID.' }).exactOptional(),
        index: z
          .int32()
          .meta({ description: 'Index of the custom metric.', readOnly: true })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#customMetric')
          .meta({
            description:
              'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
            readOnly: true,
          })
          .exactOptional(),
        max_value: z.string().meta({ description: 'Max value of custom metric.' }).exactOptional(),
        min_value: z.string().meta({ description: 'Min value of custom metric.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the custom metric.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the property to which the custom metric belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#webproperty')
              .meta({ description: 'Type of the parent link. Set to "analytics#webproperty".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Scope of the custom metric: HIT or PRODUCT.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for the custom metric', readOnly: true })
          .exactOptional(),
        type: z.string().meta({ description: 'Data type of custom metric.' }).exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom metric was last modified.', readOnly: true })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        customMetricId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        ignoreCustomDataSourceLinks: z.stringbool().exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Boolean indicating whether the custom metric is active.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom metric was created.', readOnly: true })
          .exactOptional(),
        id: z.string().meta({ description: 'Custom metric ID.' }).exactOptional(),
        index: z
          .int32()
          .meta({ description: 'Index of the custom metric.', readOnly: true })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#customMetric')
          .meta({
            description:
              'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
            readOnly: true,
          })
          .exactOptional(),
        max_value: z.string().meta({ description: 'Max value of custom metric.' }).exactOptional(),
        min_value: z.string().meta({ description: 'Min value of custom metric.' }).exactOptional(),
        name: z.string().meta({ description: 'Name of the custom metric.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the property to which the custom metric belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#webproperty')
              .meta({ description: 'Type of the parent link. Set to "analytics#webproperty".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
          })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Scope of the custom metric: HIT or PRODUCT.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for the custom metric', readOnly: true })
          .exactOptional(),
        type: z.string().meta({ description: 'Data type of custom metric.' }).exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the custom metric was last modified.', readOnly: true })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        adWordsAccounts: z
          .array(AdWordsAccountSchema)
          .meta({
            description:
              'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
          })
          .exactOptional(),
        entity: z
          .object({ webPropertyRef: WebPropertyRefSchema.exactOptional() })
          .meta({ description: 'Web property being linked.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Entity Google Ads link ID' }).exactOptional(),
        kind: z
          .string()
          .default('analytics#entityAdWordsLink')
          .meta({ description: 'Resource type for entity Google Ads link.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the link. This field is required when creating a Google Ads link.',
          })
          .exactOptional(),
        profileIds: z
          .array(z.string())
          .meta({ description: 'IDs of linked Views (Profiles) represented as strings.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'URL link for this Google Analytics - Google Ads link.' })
          .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          webPropertyAdWordsLinkId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          webPropertyAdWordsLinkId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          adWordsAccounts: z
            .array(AdWordsAccountSchema)
            .meta({
              description:
                'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
            })
            .exactOptional(),
          entity: z
            .object({ webPropertyRef: WebPropertyRefSchema.exactOptional() })
            .meta({ description: 'Web property being linked.' })
            .exactOptional(),
          id: z.string().meta({ description: 'Entity Google Ads link ID' }).exactOptional(),
          kind: z
            .string()
            .default('analytics#entityAdWordsLink')
            .meta({ description: 'Resource type for entity Google Ads link.' })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Name of the link. This field is required when creating a Google Ads link.',
            })
            .exactOptional(),
          profileIds: z
            .array(z.string())
            .meta({ description: 'IDs of linked Views (Profiles) represented as strings.' })
            .exactOptional(),
          selfLink: z
            .string()
            .meta({ description: 'URL link for this Google Analytics - Google Ads link.' })
            .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          webPropertyAdWordsLinkId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          webPropertyAdWordsLinkId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          adWordsAccounts: z
            .array(AdWordsAccountSchema)
            .meta({
              description:
                'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
            })
            .exactOptional(),
          entity: z
            .object({ webPropertyRef: WebPropertyRefSchema.exactOptional() })
            .meta({ description: 'Web property being linked.' })
            .exactOptional(),
          id: z.string().meta({ description: 'Entity Google Ads link ID' }).exactOptional(),
          kind: z
            .string()
            .default('analytics#entityAdWordsLink')
            .meta({ description: 'Resource type for entity Google Ads link.' })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Name of the link. This field is required when creating a Google Ads link.',
            })
            .exactOptional(),
          profileIds: z
            .array(z.string())
            .meta({ description: 'IDs of linked Views (Profiles) represented as strings.' })
            .exactOptional(),
          selfLink: z
            .string()
            .meta({ description: 'URL link for this Google Analytics - Google Ads link.' })
            .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        entity: z
          .object({
            accountRef: AccountRefSchema.meta({
              description: 'Account for this link.',
            }).exactOptional(),
            profileRef: ProfileRefSchema.meta({
              description: 'View (Profile) for this link.',
            }).exactOptional(),
            webPropertyRef: WebPropertyRefSchema.meta({
              description: 'Web property for this link.',
            }).exactOptional(),
          })
          .meta({
            description:
              'Entity for this link. It can be an account, a web property, or a view (profile).',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Entity user link ID' }).exactOptional(),
        kind: z
          .string()
          .default('analytics#entityUserLink')
          .meta({ description: 'Resource type for entity user link.' })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                readOnly: true,
              })
              .exactOptional(),
            local: z
              .array(z.string())
              .meta({
                description:
                  'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this entity.' })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Self link for this resource.' }).exactOptional(),
        userRef: UserRefSchema.exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        linkId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        entity: z
          .object({
            accountRef: AccountRefSchema.meta({
              description: 'Account for this link.',
            }).exactOptional(),
            profileRef: ProfileRefSchema.meta({
              description: 'View (Profile) for this link.',
            }).exactOptional(),
            webPropertyRef: WebPropertyRefSchema.meta({
              description: 'Web property for this link.',
            }).exactOptional(),
          })
          .meta({
            description:
              'Entity for this link. It can be an account, a web property, or a view (profile).',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Entity user link ID' }).exactOptional(),
        kind: z
          .string()
          .default('analytics#entityUserLink')
          .meta({ description: 'Resource type for entity user link.' })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                readOnly: true,
              })
              .exactOptional(),
            local: z
              .array(z.string())
              .meta({
                description:
                  'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this entity.' })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Self link for this resource.' }).exactOptional(),
        userRef: UserRefSchema.exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        linkId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        botFilteringEnabled: z
          .boolean()
          .meta({
            description: 'Indicates whether bot filtering is enabled for this view (profile).',
          })
          .exactOptional(),
        childLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the list of goals for this view (profile).' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#goals')
              .meta({ description: 'Value is "analytics#goals".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Child link for this view (profile). Points to the list of goals for this view (profile).',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this view (profile) was created.', readOnly: true })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
          })
          .exactOptional(),
        defaultPage: z
          .string()
          .meta({ description: 'Default page for this view (profile).' })
          .exactOptional(),
        eCommerceTracking: z
          .boolean()
          .meta({
            description: 'Indicates whether ecommerce tracking is enabled for this view (profile).',
          })
          .exactOptional(),
        enhancedECommerceTracking: z
          .boolean()
          .meta({
            description:
              'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
          })
          .exactOptional(),
        excludeQueryParameters: z
          .string()
          .meta({ description: 'The query parameters that are excluded from this view (profile).' })
          .exactOptional(),
        id: z.string().meta({ description: 'View (Profile) ID.' }).exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({
            description: 'Internal ID for the web property to which this view (profile) belongs.',
            readOnly: true,
          })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#profile')
          .meta({ description: 'Resource type for Analytics view (profile).', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this view (profile).' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({
                description: 'Link to the web property to which this view (profile) belongs.',
              })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#webproperty')
              .meta({ description: 'Value is "analytics#webproperty".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
          })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this view (profile).' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this view (profile).', readOnly: true })
          .exactOptional(),
        siteSearchCategoryParameters: z
          .string()
          .meta({ description: 'Site search category parameters for this view (profile).' })
          .exactOptional(),
        siteSearchQueryParameters: z
          .string()
          .meta({ description: 'The site search query parameters for this view (profile).' })
          .exactOptional(),
        starred: z
          .boolean()
          .meta({ description: 'Indicates whether this view (profile) is starred or not.' })
          .exactOptional(),
        stripSiteSearchCategoryParameters: z
          .boolean()
          .meta({
            description:
              'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
          })
          .exactOptional(),
        stripSiteSearchQueryParameters: z
          .boolean()
          .meta({
            description:
              'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({
            description:
              'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'View (Profile) type. Supported types: WEB or APP.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this view (profile) was last modified.', readOnly: true })
          .exactOptional(),
        websiteUrl: z
          .string()
          .meta({ description: 'Website URL for this view (profile).' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        botFilteringEnabled: z
          .boolean()
          .meta({
            description: 'Indicates whether bot filtering is enabled for this view (profile).',
          })
          .exactOptional(),
        childLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the list of goals for this view (profile).' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#goals')
              .meta({ description: 'Value is "analytics#goals".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Child link for this view (profile). Points to the list of goals for this view (profile).',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this view (profile) was created.', readOnly: true })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
          })
          .exactOptional(),
        defaultPage: z
          .string()
          .meta({ description: 'Default page for this view (profile).' })
          .exactOptional(),
        eCommerceTracking: z
          .boolean()
          .meta({
            description: 'Indicates whether ecommerce tracking is enabled for this view (profile).',
          })
          .exactOptional(),
        enhancedECommerceTracking: z
          .boolean()
          .meta({
            description:
              'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
          })
          .exactOptional(),
        excludeQueryParameters: z
          .string()
          .meta({ description: 'The query parameters that are excluded from this view (profile).' })
          .exactOptional(),
        id: z.string().meta({ description: 'View (Profile) ID.' }).exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({
            description: 'Internal ID for the web property to which this view (profile) belongs.',
            readOnly: true,
          })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#profile')
          .meta({ description: 'Resource type for Analytics view (profile).', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this view (profile).' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({
                description: 'Link to the web property to which this view (profile) belongs.',
              })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#webproperty')
              .meta({ description: 'Value is "analytics#webproperty".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
          })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this view (profile).' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this view (profile).', readOnly: true })
          .exactOptional(),
        siteSearchCategoryParameters: z
          .string()
          .meta({ description: 'Site search category parameters for this view (profile).' })
          .exactOptional(),
        siteSearchQueryParameters: z
          .string()
          .meta({ description: 'The site search query parameters for this view (profile).' })
          .exactOptional(),
        starred: z
          .boolean()
          .meta({ description: 'Indicates whether this view (profile) is starred or not.' })
          .exactOptional(),
        stripSiteSearchCategoryParameters: z
          .boolean()
          .meta({
            description:
              'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
          })
          .exactOptional(),
        stripSiteSearchQueryParameters: z
          .boolean()
          .meta({
            description:
              'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({
            description:
              'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'View (Profile) type. Supported types: WEB or APP.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this view (profile) was last modified.', readOnly: true })
          .exactOptional(),
        websiteUrl: z
          .string()
          .meta({ description: 'Website URL for this view (profile).' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        botFilteringEnabled: z
          .boolean()
          .meta({
            description: 'Indicates whether bot filtering is enabled for this view (profile).',
          })
          .exactOptional(),
        childLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the list of goals for this view (profile).' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#goals')
              .meta({ description: 'Value is "analytics#goals".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Child link for this view (profile). Points to the list of goals for this view (profile).',
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this view (profile) was created.', readOnly: true })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
          })
          .exactOptional(),
        defaultPage: z
          .string()
          .meta({ description: 'Default page for this view (profile).' })
          .exactOptional(),
        eCommerceTracking: z
          .boolean()
          .meta({
            description: 'Indicates whether ecommerce tracking is enabled for this view (profile).',
          })
          .exactOptional(),
        enhancedECommerceTracking: z
          .boolean()
          .meta({
            description:
              'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
          })
          .exactOptional(),
        excludeQueryParameters: z
          .string()
          .meta({ description: 'The query parameters that are excluded from this view (profile).' })
          .exactOptional(),
        id: z.string().meta({ description: 'View (Profile) ID.' }).exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({
            description: 'Internal ID for the web property to which this view (profile) belongs.',
            readOnly: true,
          })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#profile')
          .meta({ description: 'Resource type for Analytics view (profile).', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of this view (profile).' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({
                description: 'Link to the web property to which this view (profile) belongs.',
              })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#webproperty')
              .meta({ description: 'Value is "analytics#webproperty".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
          })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this view (profile).' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this view (profile).', readOnly: true })
          .exactOptional(),
        siteSearchCategoryParameters: z
          .string()
          .meta({ description: 'Site search category parameters for this view (profile).' })
          .exactOptional(),
        siteSearchQueryParameters: z
          .string()
          .meta({ description: 'The site search query parameters for this view (profile).' })
          .exactOptional(),
        starred: z
          .boolean()
          .meta({ description: 'Indicates whether this view (profile) is starred or not.' })
          .exactOptional(),
        stripSiteSearchCategoryParameters: z
          .boolean()
          .meta({
            description:
              'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
          })
          .exactOptional(),
        stripSiteSearchQueryParameters: z
          .boolean()
          .meta({
            description:
              'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({
            description:
              'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'View (Profile) type. Supported types: WEB or APP.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this view (profile) was last modified.', readOnly: true })
          .exactOptional(),
        websiteUrl: z
          .string()
          .meta({ description: 'Website URL for this view (profile).' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        entity: z
          .object({
            accountRef: AccountRefSchema.meta({
              description: 'Account for this link.',
            }).exactOptional(),
            profileRef: ProfileRefSchema.meta({
              description: 'View (Profile) for this link.',
            }).exactOptional(),
            webPropertyRef: WebPropertyRefSchema.meta({
              description: 'Web property for this link.',
            }).exactOptional(),
          })
          .meta({
            description:
              'Entity for this link. It can be an account, a web property, or a view (profile).',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Entity user link ID' }).exactOptional(),
        kind: z
          .string()
          .default('analytics#entityUserLink')
          .meta({ description: 'Resource type for entity user link.' })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                readOnly: true,
              })
              .exactOptional(),
            local: z
              .array(z.string())
              .meta({
                description:
                  'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this entity.' })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Self link for this resource.' }).exactOptional(),
        userRef: UserRefSchema.exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        linkId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        entity: z
          .object({
            accountRef: AccountRefSchema.meta({
              description: 'Account for this link.',
            }).exactOptional(),
            profileRef: ProfileRefSchema.meta({
              description: 'View (Profile) for this link.',
            }).exactOptional(),
            webPropertyRef: WebPropertyRefSchema.meta({
              description: 'Web property for this link.',
            }).exactOptional(),
          })
          .meta({
            description:
              'Entity for this link. It can be an account, a web property, or a view (profile).',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'Entity user link ID' }).exactOptional(),
        kind: z
          .string()
          .default('analytics#entityUserLink')
          .meta({ description: 'Resource type for entity user link.' })
          .exactOptional(),
        permissions: z
          .object({
            effective: z
              .array(z.string())
              .meta({
                description:
                  'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                readOnly: true,
              })
              .exactOptional(),
            local: z
              .array(z.string())
              .meta({
                description:
                  'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Permissions the user has for this entity.' })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Self link for this resource.' }).exactOptional(),
        userRef: UserRefSchema.exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the experiment was created. This field is read-only.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Notes about this experiment.' })
          .exactOptional(),
        editableInGaUi: z
          .boolean()
          .meta({
            description:
              'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
          })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
          })
          .exactOptional(),
        equalWeighting: z
          .boolean()
          .meta({
            description:
              'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Experiment ID. Required for patch and update. Disallowed for create.',
          })
          .exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({
            description:
              'Internal ID for the web property to which this experiment belongs. This field is read-only.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#experiment')
          .meta({
            description: 'Resource type for an Analytics experiment. This field is read-only.',
          })
          .exactOptional(),
        minimumExperimentLengthInDays: z
          .int32()
          .meta({
            description:
              'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
          })
          .exactOptional(),
        objectiveMetric: z
          .string()
          .meta({
            description:
              'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
          })
          .exactOptional(),
        optimizationType: z
          .string()
          .meta({
            description:
              'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
          })
          .exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({
                description:
                  'Link to the view (profile) to which this experiment belongs. This field is read-only.',
              })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#profile')
              .meta({ description: 'Value is "analytics#profile". This field is read-only.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
          })
          .exactOptional(),
        reasonExperimentEnded: z
          .string()
          .meta({
            description:
              'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
          })
          .exactOptional(),
        rewriteVariationUrlsAsOriginal: z
          .boolean()
          .meta({
            description:
              'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
          })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this experiment. This field is read-only.' })
          .exactOptional(),
        servingFramework: z
          .string()
          .meta({
            description:
              'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
          })
          .exactOptional(),
        snippet: z
          .string()
          .meta({
            description:
              'The snippet of code to include on the control page(s). This field is read-only.',
          })
          .exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
          })
          .exactOptional(),
        trafficCoverage: z
          .number()
          .meta({
            description:
              'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time the experiment was last modified. This field is read-only.' })
          .exactOptional(),
        variations: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description:
                    'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                })
                .exactOptional(),
              status: z
                .string()
                .meta({
                  description:
                    'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                })
                .exactOptional(),
              url: z
                .string()
                .meta({
                  description:
                    'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                })
                .exactOptional(),
              weight: z
                .number()
                .meta({
                  description:
                    'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                })
                .exactOptional(),
              won: z
                .boolean()
                .meta({
                  description:
                    'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
          })
          .exactOptional(),
        winnerConfidenceLevel: z
          .number()
          .meta({
            description:
              'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
          })
          .exactOptional(),
        winnerFound: z
          .boolean()
          .meta({
            description:
              'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
          })
          .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          experimentId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          experimentId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          created: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Time the experiment was created. This field is read-only.' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'Notes about this experiment.' })
            .exactOptional(),
          editableInGaUi: z
            .boolean()
            .meta({
              description:
                'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
            })
            .exactOptional(),
          endTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
            })
            .exactOptional(),
          equalWeighting: z
            .boolean()
            .meta({
              description:
                'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
            })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'Experiment ID. Required for patch and update. Disallowed for create.',
            })
            .exactOptional(),
          internalWebPropertyId: z
            .string()
            .meta({
              description:
                'Internal ID for the web property to which this experiment belongs. This field is read-only.',
            })
            .exactOptional(),
          kind: z
            .string()
            .default('analytics#experiment')
            .meta({
              description: 'Resource type for an Analytics experiment. This field is read-only.',
            })
            .exactOptional(),
          minimumExperimentLengthInDays: z
            .int32()
            .meta({
              description:
                'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
            })
            .exactOptional(),
          objectiveMetric: z
            .string()
            .meta({
              description:
                'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
            })
            .exactOptional(),
          optimizationType: z
            .string()
            .meta({
              description:
                'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
            })
            .exactOptional(),
          parentLink: z
            .object({
              href: z
                .string()
                .meta({
                  description:
                    'Link to the view (profile) to which this experiment belongs. This field is read-only.',
                })
                .exactOptional(),
              type: z
                .string()
                .default('analytics#profile')
                .meta({ description: 'Value is "analytics#profile". This field is read-only.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
            })
            .exactOptional(),
          reasonExperimentEnded: z
            .string()
            .meta({
              description:
                'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
            })
            .exactOptional(),
          rewriteVariationUrlsAsOriginal: z
            .boolean()
            .meta({
              description:
                'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
            })
            .exactOptional(),
          selfLink: z
            .string()
            .meta({ description: 'Link for this experiment. This field is read-only.' })
            .exactOptional(),
          servingFramework: z
            .string()
            .meta({
              description:
                'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
            })
            .exactOptional(),
          snippet: z
            .string()
            .meta({
              description:
                'The snippet of code to include on the control page(s). This field is read-only.',
            })
            .exactOptional(),
          startTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
            })
            .exactOptional(),
          status: z
            .string()
            .meta({
              description:
                'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
            })
            .exactOptional(),
          trafficCoverage: z
            .number()
            .meta({
              description:
                'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
            })
            .exactOptional(),
          updated: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Time the experiment was last modified. This field is read-only.',
            })
            .exactOptional(),
          variations: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({
                    description:
                      'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                  })
                  .exactOptional(),
                status: z
                  .string()
                  .meta({
                    description:
                      'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                  })
                  .exactOptional(),
                weight: z
                  .number()
                  .meta({
                    description:
                      'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                  })
                  .exactOptional(),
                won: z
                  .boolean()
                  .meta({
                    description:
                      'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
            })
            .exactOptional(),
          winnerConfidenceLevel: z
            .number()
            .meta({
              description:
                'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
            })
            .exactOptional(),
          winnerFound: z
            .boolean()
            .meta({
              description:
                'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
            })
            .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          experimentId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          experimentId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          created: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Time the experiment was created. This field is read-only.' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'Notes about this experiment.' })
            .exactOptional(),
          editableInGaUi: z
            .boolean()
            .meta({
              description:
                'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
            })
            .exactOptional(),
          endTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
            })
            .exactOptional(),
          equalWeighting: z
            .boolean()
            .meta({
              description:
                'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
            })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description: 'Experiment ID. Required for patch and update. Disallowed for create.',
            })
            .exactOptional(),
          internalWebPropertyId: z
            .string()
            .meta({
              description:
                'Internal ID for the web property to which this experiment belongs. This field is read-only.',
            })
            .exactOptional(),
          kind: z
            .string()
            .default('analytics#experiment')
            .meta({
              description: 'Resource type for an Analytics experiment. This field is read-only.',
            })
            .exactOptional(),
          minimumExperimentLengthInDays: z
            .int32()
            .meta({
              description:
                'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
            })
            .exactOptional(),
          objectiveMetric: z
            .string()
            .meta({
              description:
                'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
            })
            .exactOptional(),
          optimizationType: z
            .string()
            .meta({
              description:
                'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
            })
            .exactOptional(),
          parentLink: z
            .object({
              href: z
                .string()
                .meta({
                  description:
                    'Link to the view (profile) to which this experiment belongs. This field is read-only.',
                })
                .exactOptional(),
              type: z
                .string()
                .default('analytics#profile')
                .meta({ description: 'Value is "analytics#profile". This field is read-only.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
            })
            .exactOptional(),
          reasonExperimentEnded: z
            .string()
            .meta({
              description:
                'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
            })
            .exactOptional(),
          rewriteVariationUrlsAsOriginal: z
            .boolean()
            .meta({
              description:
                'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
            })
            .exactOptional(),
          selfLink: z
            .string()
            .meta({ description: 'Link for this experiment. This field is read-only.' })
            .exactOptional(),
          servingFramework: z
            .string()
            .meta({
              description:
                'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
            })
            .exactOptional(),
          snippet: z
            .string()
            .meta({
              description:
                'The snippet of code to include on the control page(s). This field is read-only.',
            })
            .exactOptional(),
          startTime: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
            })
            .exactOptional(),
          status: z
            .string()
            .meta({
              description:
                'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
            })
            .exactOptional(),
          trafficCoverage: z
            .number()
            .meta({
              description:
                'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
            })
            .exactOptional(),
          updated: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Time the experiment was last modified. This field is read-only.',
            })
            .exactOptional(),
          variations: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({
                    description:
                      'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                  })
                  .exactOptional(),
                status: z
                  .string()
                  .meta({
                    description:
                      'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                  })
                  .exactOptional(),
                weight: z
                  .number()
                  .meta({
                    description:
                      'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                  })
                  .exactOptional(),
                won: z
                  .boolean()
                  .meta({
                    description:
                      'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
            })
            .exactOptional(),
          winnerConfidenceLevel: z
            .number()
            .meta({
              description:
                'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
            })
            .exactOptional(),
          winnerFound: z
            .boolean()
            .meta({
              description:
                'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
            })
            .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Determines whether this goal is active.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this goal was created.' })
          .exactOptional(),
        eventDetails: z
          .object({
            eventConditions: z
              .array(
                z.object({
                  comparisonType: z
                    .string()
                    .meta({
                      description:
                        'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                    })
                    .exactOptional(),
                  comparisonValue: z
                    .string()
                    .meta({ description: 'Value used for this comparison.' })
                    .exactOptional(),
                  expression: z
                    .string()
                    .meta({ description: 'Expression used for this match.' })
                    .exactOptional(),
                  matchType: z
                    .string()
                    .meta({
                      description:
                        'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of event conditions.' })
              .exactOptional(),
            useEventValue: z
              .boolean()
              .meta({
                description:
                  'Determines if the event value should be used as the value for this goal.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type EVENT.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Goal ID.' }).exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({ description: 'Internal ID for the web property to which this goal belongs.' })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#goal')
          .meta({ description: 'Resource type for an Analytics goal.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Goal name.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the view (profile) to which this goal belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#profile')
              .meta({ description: 'Value is "analytics#profile".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Link for this goal.' }).exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this goal was last modified.' })
          .exactOptional(),
        urlDestinationDetails: z
          .object({
            caseSensitive: z
              .boolean()
              .meta({
                description:
                  'Determines if the goal URL must exactly match the capitalization of visited URLs.',
              })
              .exactOptional(),
            firstStepRequired: z
              .boolean()
              .meta({ description: 'Determines if the first step in this goal is required.' })
              .exactOptional(),
            matchType: z
              .string()
              .meta({
                description:
                  'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
              })
              .exactOptional(),
            steps: z
              .array(
                z.object({
                  name: z.string().meta({ description: 'Step name.' }).exactOptional(),
                  number: z.int32().meta({ description: 'Step number.' }).exactOptional(),
                  url: z.string().meta({ description: 'URL for this step.' }).exactOptional(),
                }),
              )
              .meta({ description: 'List of steps configured for this goal funnel.' })
              .exactOptional(),
            url: z.string().meta({ description: 'URL for this goal.' }).exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type URL_DESTINATION.' })
          .exactOptional(),
        value: z.float32().meta({ description: 'Goal value.' }).exactOptional(),
        visitNumPagesDetails: z
          .object({
            comparisonType: z
              .string()
              .meta({
                description:
                  'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
              })
              .exactOptional(),
            comparisonValue: z
              .string()
              .meta({ description: 'Value used for this comparison.' })
              .exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type VISIT_NUM_PAGES.' })
          .exactOptional(),
        visitTimeOnSiteDetails: z
          .object({
            comparisonType: z
              .string()
              .meta({
                description: 'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
              })
              .exactOptional(),
            comparisonValue: z
              .string()
              .meta({ description: 'Value used for this comparison.' })
              .exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        goalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        goalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Determines whether this goal is active.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this goal was created.' })
          .exactOptional(),
        eventDetails: z
          .object({
            eventConditions: z
              .array(
                z.object({
                  comparisonType: z
                    .string()
                    .meta({
                      description:
                        'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                    })
                    .exactOptional(),
                  comparisonValue: z
                    .string()
                    .meta({ description: 'Value used for this comparison.' })
                    .exactOptional(),
                  expression: z
                    .string()
                    .meta({ description: 'Expression used for this match.' })
                    .exactOptional(),
                  matchType: z
                    .string()
                    .meta({
                      description:
                        'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of event conditions.' })
              .exactOptional(),
            useEventValue: z
              .boolean()
              .meta({
                description:
                  'Determines if the event value should be used as the value for this goal.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type EVENT.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Goal ID.' }).exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({ description: 'Internal ID for the web property to which this goal belongs.' })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#goal')
          .meta({ description: 'Resource type for an Analytics goal.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Goal name.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the view (profile) to which this goal belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#profile')
              .meta({ description: 'Value is "analytics#profile".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Link for this goal.' }).exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this goal was last modified.' })
          .exactOptional(),
        urlDestinationDetails: z
          .object({
            caseSensitive: z
              .boolean()
              .meta({
                description:
                  'Determines if the goal URL must exactly match the capitalization of visited URLs.',
              })
              .exactOptional(),
            firstStepRequired: z
              .boolean()
              .meta({ description: 'Determines if the first step in this goal is required.' })
              .exactOptional(),
            matchType: z
              .string()
              .meta({
                description:
                  'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
              })
              .exactOptional(),
            steps: z
              .array(
                z.object({
                  name: z.string().meta({ description: 'Step name.' }).exactOptional(),
                  number: z.int32().meta({ description: 'Step number.' }).exactOptional(),
                  url: z.string().meta({ description: 'URL for this step.' }).exactOptional(),
                }),
              )
              .meta({ description: 'List of steps configured for this goal funnel.' })
              .exactOptional(),
            url: z.string().meta({ description: 'URL for this goal.' }).exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type URL_DESTINATION.' })
          .exactOptional(),
        value: z.float32().meta({ description: 'Goal value.' }).exactOptional(),
        visitNumPagesDetails: z
          .object({
            comparisonType: z
              .string()
              .meta({
                description:
                  'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
              })
              .exactOptional(),
            comparisonValue: z
              .string()
              .meta({ description: 'Value used for this comparison.' })
              .exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type VISIT_NUM_PAGES.' })
          .exactOptional(),
        visitTimeOnSiteDetails: z
          .object({
            comparisonType: z
              .string()
              .meta({
                description: 'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
              })
              .exactOptional(),
            comparisonValue: z
              .string()
              .meta({ description: 'Value used for this comparison.' })
              .exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        goalId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Determines whether this goal is active.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this goal was created.' })
          .exactOptional(),
        eventDetails: z
          .object({
            eventConditions: z
              .array(
                z.object({
                  comparisonType: z
                    .string()
                    .meta({
                      description:
                        'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                    })
                    .exactOptional(),
                  comparisonValue: z
                    .string()
                    .meta({ description: 'Value used for this comparison.' })
                    .exactOptional(),
                  expression: z
                    .string()
                    .meta({ description: 'Expression used for this match.' })
                    .exactOptional(),
                  matchType: z
                    .string()
                    .meta({
                      description:
                        'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of event conditions.' })
              .exactOptional(),
            useEventValue: z
              .boolean()
              .meta({
                description:
                  'Determines if the event value should be used as the value for this goal.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type EVENT.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Goal ID.' }).exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({ description: 'Internal ID for the web property to which this goal belongs.' })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#goal')
          .meta({ description: 'Resource type for an Analytics goal.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Goal name.' }).exactOptional(),
        parentLink: z
          .object({
            href: z
              .string()
              .meta({ description: 'Link to the view (profile) to which this goal belongs.' })
              .exactOptional(),
            type: z
              .string()
              .default('analytics#profile')
              .meta({ description: 'Value is "analytics#profile".' })
              .exactOptional(),
          })
          .meta({
            description:
              'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Link for this goal.' }).exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this goal was last modified.' })
          .exactOptional(),
        urlDestinationDetails: z
          .object({
            caseSensitive: z
              .boolean()
              .meta({
                description:
                  'Determines if the goal URL must exactly match the capitalization of visited URLs.',
              })
              .exactOptional(),
            firstStepRequired: z
              .boolean()
              .meta({ description: 'Determines if the first step in this goal is required.' })
              .exactOptional(),
            matchType: z
              .string()
              .meta({
                description:
                  'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
              })
              .exactOptional(),
            steps: z
              .array(
                z.object({
                  name: z.string().meta({ description: 'Step name.' }).exactOptional(),
                  number: z.int32().meta({ description: 'Step number.' }).exactOptional(),
                  url: z.string().meta({ description: 'URL for this step.' }).exactOptional(),
                }),
              )
              .meta({ description: 'List of steps configured for this goal funnel.' })
              .exactOptional(),
            url: z.string().meta({ description: 'URL for this goal.' }).exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type URL_DESTINATION.' })
          .exactOptional(),
        value: z.float32().meta({ description: 'Goal value.' }).exactOptional(),
        visitNumPagesDetails: z
          .object({
            comparisonType: z
              .string()
              .meta({
                description:
                  'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
              })
              .exactOptional(),
            comparisonValue: z
              .string()
              .meta({ description: 'Value used for this comparison.' })
              .exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type VISIT_NUM_PAGES.' })
          .exactOptional(),
        visitTimeOnSiteDetails: z
          .object({
            comparisonType: z
              .string()
              .meta({
                description: 'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
              })
              .exactOptional(),
            comparisonValue: z
              .string()
              .meta({ description: 'Value used for this comparison.' })
              .exactOptional(),
          })
          .meta({ description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' })
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        filterRef: FilterRefSchema.exactOptional(),
        id: z.string().meta({ description: 'Profile filter link ID.' }).exactOptional(),
        kind: z
          .string()
          .default('analytics#profileFilterLink')
          .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
          .exactOptional(),
        profileRef: ProfileRefSchema.exactOptional(),
        rank: z
          .int32()
          .meta({
            description:
              "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
          })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this profile filter link.', readOnly: true })
          .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          filterRef: FilterRefSchema.exactOptional(),
          id: z.string().meta({ description: 'Profile filter link ID.' }).exactOptional(),
          kind: z
            .string()
            .default('analytics#profileFilterLink')
            .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
            .exactOptional(),
          profileRef: ProfileRefSchema.exactOptional(),
          rank: z
            .int32()
            .meta({
              description:
                "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
            })
            .exactOptional(),
          selfLink: z
            .string()
            .meta({ description: 'Link for this profile filter link.', readOnly: true })
            .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          filterRef: FilterRefSchema.exactOptional(),
          id: z.string().meta({ description: 'Profile filter link ID.' }).exactOptional(),
          kind: z
            .string()
            .default('analytics#profileFilterLink')
            .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
            .exactOptional(),
          profileRef: ProfileRefSchema.exactOptional(),
          rank: z
            .int32()
            .meta({
              description:
                "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
            })
            .exactOptional(),
          selfLink: z
            .string()
            .meta({ description: 'Link for this profile filter link.', readOnly: true })
            .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        cloudStorageDownloadDetails: z
          .object({
            bucketId: z
              .string()
              .meta({ description: 'Id of the bucket the file object is stored in.' })
              .exactOptional(),
            objectId: z
              .string()
              .meta({ description: 'Id of the file object containing the report data.' })
              .exactOptional(),
          })
          .meta({
            description: 'Download details for a file stored in Google Cloud Storage.',
            readOnly: true,
          })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this unsampled report was created.', readOnly: true })
          .exactOptional(),
        dimensions: z
          .string()
          .meta({ description: 'The dimensions for the unsampled report.' })
          .exactOptional(),
        downloadType: z
          .string()
          .meta({
            description:
              'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
            readOnly: true,
          })
          .exactOptional(),
        driveDownloadDetails: z
          .object({
            documentId: z
              .string()
              .meta({ description: 'Id of the document/file containing the report data.' })
              .exactOptional(),
          })
          .meta({
            description: 'Download details for a file stored in Google Drive.',
            readOnly: true,
          })
          .exactOptional(),
        'end-date': z
          .string()
          .meta({ description: 'The end date for the unsampled report.' })
          .exactOptional(),
        filters: z
          .string()
          .meta({ description: 'The filters for the unsampled report.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Unsampled report ID.' }).exactOptional(),
        kind: z
          .string()
          .default('analytics#unsampledReport')
          .meta({ description: 'Resource type for an Analytics unsampled report.', readOnly: true })
          .exactOptional(),
        metrics: z
          .string()
          .meta({ description: 'The metrics for the unsampled report.' })
          .exactOptional(),
        segment: z
          .string()
          .meta({ description: 'The segment for the unsampled report.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'Link for this unsampled report.', readOnly: true })
          .exactOptional(),
        'start-date': z
          .string()
          .meta({ description: 'The start date for the unsampled report.' })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
            readOnly: true,
          })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the unsampled report.' }).exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this unsampled report was last modified.', readOnly: true })
          .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          unsampledReportId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          unsampledReportId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        type: z.string().exactOptional(),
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
      z.object({
        accountId: z.string(),
        webPropertyId: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        audienceDefinition: z
          .object({
            includeConditions: IncludeConditionsSchema.meta({
              description: 'Defines the conditions to include users to the audience.',
            }).exactOptional(),
          })
          .meta({
            description:
              'The simple audience definition that will cause a user to be added to an audience.',
          })
          .exactOptional(),
        audienceType: z
          .string()
          .meta({ description: 'The type of audience, either SIMPLE or STATE_BASED.' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time this remarketing audience was created.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of this remarketing audience.', readOnly: true })
          .exactOptional(),
        id: z.string().meta({ description: 'Remarketing Audience ID.' }).exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({
            description:
              'Internal ID for the web property to which this remarketing audience belongs.',
            readOnly: true,
          })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#remarketingAudience')
          .meta({ description: 'Collection type.' })
          .exactOptional(),
        linkedAdAccounts: z
          .array(LinkedForeignAccountSchema)
          .meta({
            description:
              'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
          })
          .exactOptional(),
        linkedViews: z
          .array(z.string())
          .meta({
            description: 'The views (profiles) that this remarketing audience is linked to.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of this remarketing audience.' })
          .exactOptional(),
        stateBasedAudienceDefinition: z
          .object({
            excludeConditions: z
              .object({
                exclusionDuration: z
                  .string()
                  .meta({ description: 'Whether to make the exclusion TEMPORARY or PERMANENT.' })
                  .exactOptional(),
                segment: z
                  .string()
                  .meta({
                    description:
                      'The segment condition that will cause a user to be removed from an audience.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Defines the conditions to exclude users from the audience.' })
              .exactOptional(),
            includeConditions: IncludeConditionsSchema.meta({
              description: 'Defines the conditions to include users to the audience.',
            }).exactOptional(),
          })
          .meta({
            description:
              'A state based audience definition that will cause a user to be added or removed from an audience.',
          })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Time this remarketing audience was last modified.',
            readOnly: true,
          })
          .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          remarketingAudienceId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          remarketingAudienceId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          audienceDefinition: z
            .object({
              includeConditions: IncludeConditionsSchema.meta({
                description: 'Defines the conditions to include users to the audience.',
              }).exactOptional(),
            })
            .meta({
              description:
                'The simple audience definition that will cause a user to be added to an audience.',
            })
            .exactOptional(),
          audienceType: z
            .string()
            .meta({ description: 'The type of audience, either SIMPLE or STATE_BASED.' })
            .exactOptional(),
          created: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Time this remarketing audience was created.', readOnly: true })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'The description of this remarketing audience.', readOnly: true })
            .exactOptional(),
          id: z.string().meta({ description: 'Remarketing Audience ID.' }).exactOptional(),
          internalWebPropertyId: z
            .string()
            .meta({
              description:
                'Internal ID for the web property to which this remarketing audience belongs.',
              readOnly: true,
            })
            .exactOptional(),
          kind: z
            .string()
            .default('analytics#remarketingAudience')
            .meta({ description: 'Collection type.' })
            .exactOptional(),
          linkedAdAccounts: z
            .array(LinkedForeignAccountSchema)
            .meta({
              description:
                'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
            })
            .exactOptional(),
          linkedViews: z
            .array(z.string())
            .meta({
              description: 'The views (profiles) that this remarketing audience is linked to.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of this remarketing audience.' })
            .exactOptional(),
          stateBasedAudienceDefinition: z
            .object({
              excludeConditions: z
                .object({
                  exclusionDuration: z
                    .string()
                    .meta({ description: 'Whether to make the exclusion TEMPORARY or PERMANENT.' })
                    .exactOptional(),
                  segment: z
                    .string()
                    .meta({
                      description:
                        'The segment condition that will cause a user to be removed from an audience.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Defines the conditions to exclude users from the audience.' })
                .exactOptional(),
              includeConditions: IncludeConditionsSchema.meta({
                description: 'Defines the conditions to include users to the audience.',
              }).exactOptional(),
            })
            .meta({
              description:
                'A state based audience definition that will cause a user to be added or removed from an audience.',
            })
            .exactOptional(),
          updated: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Time this remarketing audience was last modified.',
              readOnly: true,
            })
            .exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          remarketingAudienceId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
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
        z.object({
          accountId: z.string(),
          webPropertyId: z.string(),
          remarketingAudienceId: z.string(),
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.stringbool().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          audienceDefinition: z
            .object({
              includeConditions: IncludeConditionsSchema.meta({
                description: 'Defines the conditions to include users to the audience.',
              }).exactOptional(),
            })
            .meta({
              description:
                'The simple audience definition that will cause a user to be added to an audience.',
            })
            .exactOptional(),
          audienceType: z
            .string()
            .meta({ description: 'The type of audience, either SIMPLE or STATE_BASED.' })
            .exactOptional(),
          created: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Time this remarketing audience was created.', readOnly: true })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'The description of this remarketing audience.', readOnly: true })
            .exactOptional(),
          id: z.string().meta({ description: 'Remarketing Audience ID.' }).exactOptional(),
          internalWebPropertyId: z
            .string()
            .meta({
              description:
                'Internal ID for the web property to which this remarketing audience belongs.',
              readOnly: true,
            })
            .exactOptional(),
          kind: z
            .string()
            .default('analytics#remarketingAudience')
            .meta({ description: 'Collection type.' })
            .exactOptional(),
          linkedAdAccounts: z
            .array(LinkedForeignAccountSchema)
            .meta({
              description:
                'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
            })
            .exactOptional(),
          linkedViews: z
            .array(z.string())
            .meta({
              description: 'The views (profiles) that this remarketing audience is linked to.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of this remarketing audience.' })
            .exactOptional(),
          stateBasedAudienceDefinition: z
            .object({
              excludeConditions: z
                .object({
                  exclusionDuration: z
                    .string()
                    .meta({ description: 'Whether to make the exclusion TEMPORARY or PERMANENT.' })
                    .exactOptional(),
                  segment: z
                    .string()
                    .meta({
                      description:
                        'The segment condition that will cause a user to be removed from an audience.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Defines the conditions to exclude users from the audience.' })
                .exactOptional(),
              includeConditions: IncludeConditionsSchema.meta({
                description: 'Defines the conditions to include users to the audience.',
              }).exactOptional(),
            })
            .meta({
              description:
                'A state based audience definition that will cause a user to be added or removed from an audience.',
            })
            .exactOptional(),
          updated: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Time this remarketing audience was last modified.',
              readOnly: true,
            })
            .exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        kind: z.string().default('analytics#hashClientIdRequest').exactOptional(),
        webPropertyId: z.string().exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'start-index': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        reportType: z.string(),
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        account: AccountSchema.exactOptional(),
        id: z
          .string()
          .meta({ description: 'Account ticket ID used to access the account ticket.' })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#accountTicket')
          .meta({ description: 'Resource type for account ticket.' })
          .exactOptional(),
        profile: ProfileSchema.exactOptional(),
        redirectUri: z
          .string()
          .meta({
            description:
              'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
          })
          .exactOptional(),
        webproperty: WebpropertySchema.exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountName: z.string().exactOptional(),
        kind: z
          .string()
          .default('analytics#accountTreeRequest')
          .meta({ description: 'Resource type for account ticket.' })
          .exactOptional(),
        profileName: z.string().exactOptional(),
        timezone: z.string().exactOptional(),
        webpropertyName: z.string().exactOptional(),
        websiteUrl: z.string().exactOptional(),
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        deletionRequestTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This marks the point in time for which all user data before should be deleted',
            readOnly: true,
          })
          .exactOptional(),
        firebaseProjectId: z.string().meta({ description: 'Firebase Project Id' }).exactOptional(),
        id: z
          .object({
            type: z.string().meta({ description: 'Type of user' }).exactOptional(),
            userId: z.string().meta({ description: "The User's id" }).exactOptional(),
          })
          .meta({ description: 'User ID.' })
          .exactOptional(),
        kind: z
          .string()
          .default('analytics#userDeletionRequest')
          .meta({ description: 'Value is "analytics#userDeletionRequest".' })
          .exactOptional(),
        propertyId: z.string().meta({ description: 'Property ID' }).exactOptional(),
        webPropertyId: z
          .string()
          .meta({ description: 'Web property ID of the form UA-XXXXX-YY.' })
          .exactOptional(),
      }),
    )
    .output(UserDeletionRequestSchema),
}
