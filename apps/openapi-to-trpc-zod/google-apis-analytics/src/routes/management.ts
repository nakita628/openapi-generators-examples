import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountRefSchema,
  AccountSummariesSchema,
  AccountsSchema,
  AdWordsAccountSchema,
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
  GoalSchema,
  GoalsSchema,
  HashClientIdResponseSchema,
  IncludeConditionsSchema,
  LinkedForeignAccountSchema,
  ProfileFilterLinkSchema,
  ProfileFilterLinksSchema,
  ProfileRefSchema,
  ProfileSchema,
  ProfilesSchema,
  RemarketingAudienceSchema,
  RemarketingAudiencesSchema,
  SegmentsSchema,
  UnsampledReportSchema,
  UnsampledReportsSchema,
  UploadSchema,
  UploadsSchema,
  UserRefSchema,
  WebPropertyRefSchema,
  WebpropertiesSchema,
  WebpropertySchema,
} from '../components'

const t = initTRPC.create()

export const managementRouter = t.router({
  getManagementAccountSummaries: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(AccountSummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccounts: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(AccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdEntityUserLinks: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(EntityUserLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdEntityUserLinks: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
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
        userRef: UserRefSchema.meta({ description: 'User reference.' }).exactOptional(),
      }),
    )
    .output(EntityUserLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdEntityUserLinksLinkId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        linkId: z.string(),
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
        userRef: UserRefSchema.meta({ description: 'User reference.' }).exactOptional(),
      }),
    )
    .output(EntityUserLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdEntityUserLinksLinkId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        linkId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdFilters: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdFilters: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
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
        excludeDetails: FilterExpressionSchema.meta({
          description: 'Details for the filter of the type EXCLUDE.',
        }).exactOptional(),
        id: z.string().meta({ description: 'Filter ID.' }).exactOptional(),
        includeDetails: FilterExpressionSchema.meta({
          description: 'Details for the filter of the type INCLUDE.',
        }).exactOptional(),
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
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        filterId: z.string(),
      }),
    )
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        filterId: z.string(),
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
        excludeDetails: FilterExpressionSchema.meta({
          description: 'Details for the filter of the type EXCLUDE.',
        }).exactOptional(),
        id: z.string().meta({ description: 'Filter ID.' }).exactOptional(),
        includeDetails: FilterExpressionSchema.meta({
          description: 'Details for the filter of the type INCLUDE.',
        }).exactOptional(),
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
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        filterId: z.string(),
      }),
    )
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        filterId: z.string(),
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
        excludeDetails: FilterExpressionSchema.meta({
          description: 'Details for the filter of the type EXCLUDE.',
        }).exactOptional(),
        id: z.string().meta({ description: 'Filter ID.' }).exactOptional(),
        includeDetails: FilterExpressionSchema.meta({
          description: 'Details for the filter of the type INCLUDE.',
        }).exactOptional(),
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
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebproperties: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(WebpropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebproperties: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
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
    .output(WebpropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
      }),
    )
    .output(WebpropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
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
    .output(WebpropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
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
    .output(WebpropertySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSources: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        'max-results': z.int().min(1).exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(CustomDataSourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadData:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          customDataSourceId: z.string(),
          customDataImportUids: z
            .array(z.string())
            .meta({ description: 'A list of upload UIDs.' })
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          customDataSourceId: z.string(),
          'max-results': z.int().min(1).exactOptional(),
          'start-index': z.int().min(1).exactOptional(),
        }),
      )
      .output(UploadsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          customDataSourceId: z.string(),
        }),
      )
      .output(UploadSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          customDataSourceId: z.string(),
          uploadId: z.string(),
        }),
      )
      .output(UploadSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(CustomDimensionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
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
    .output(CustomDimensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          customDimensionId: z.string(),
        }),
      )
      .output(CustomDimensionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          customDimensionId: z.string(),
          ignoreCustomDataSourceLinks: z.boolean().exactOptional(),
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
                .meta({
                  description: 'Link to the property to which the custom dimension belongs.',
                })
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
      .output(CustomDimensionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          customDimensionId: z.string(),
          ignoreCustomDataSourceLinks: z.boolean().exactOptional(),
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
                .meta({
                  description: 'Link to the property to which the custom dimension belongs.',
                })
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
      .output(CustomDimensionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(CustomMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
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
    .output(CustomMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        customMetricId: z.string(),
      }),
    )
    .output(CustomMetricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        customMetricId: z.string(),
        ignoreCustomDataSourceLinks: z.boolean().exactOptional(),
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
    .output(CustomMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        customMetricId: z.string(),
        ignoreCustomDataSourceLinks: z.boolean().exactOptional(),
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
    .output(CustomMetricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(EntityAdWordsLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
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
    .output(EntityAdWordsLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          webPropertyAdWordsLinkId: z.string(),
        }),
      )
      .output(EntityAdWordsLinkSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          webPropertyAdWordsLinkId: z.string(),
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
      .output(EntityAdWordsLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          webPropertyAdWordsLinkId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          webPropertyAdWordsLinkId: z.string(),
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
      .output(EntityAdWordsLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(EntityUserLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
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
        userRef: UserRefSchema.meta({ description: 'User reference.' }).exactOptional(),
      }),
    )
    .output(EntityUserLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        linkId: z.string(),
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
        userRef: UserRefSchema.meta({ description: 'User reference.' }).exactOptional(),
      }),
    )
    .output(EntityUserLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        linkId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(ProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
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
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
      }),
    )
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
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
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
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
    .output(ProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          'max-results': z.int().exactOptional(),
          'start-index': z.int().min(1).exactOptional(),
        }),
      )
      .output(EntityUserLinksSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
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
          selfLink: z
            .string()
            .meta({ description: 'Self link for this resource.' })
            .exactOptional(),
          userRef: UserRefSchema.meta({ description: 'User reference.' }).exactOptional(),
        }),
      )
      .output(EntityUserLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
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
          selfLink: z
            .string()
            .meta({ description: 'Self link for this resource.' })
            .exactOptional(),
          userRef: UserRefSchema.meta({ description: 'User reference.' }).exactOptional(),
        }),
      )
      .output(EntityUserLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(ExperimentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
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
    .output(ExperimentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          experimentId: z.string(),
        }),
      )
      .output(ExperimentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          experimentId: z.string(),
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
      .output(ExperimentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          experimentId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          experimentId: z.string(),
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
      .output(ExperimentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(GoalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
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
    .output(GoalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        goalId: z.string(),
      }),
    )
    .output(GoalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        profileId: z.string(),
        goalId: z.string(),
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
    .output(GoalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          goalId: z.string(),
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
      .output(GoalSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          'max-results': z.int().exactOptional(),
          'start-index': z.int().min(1).exactOptional(),
        }),
      )
      .output(ProfileFilterLinksSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          filterRef: FilterRefSchema.meta({ description: 'Filter for this link.' }).exactOptional(),
          id: z.string().meta({ description: 'Profile filter link ID.' }).exactOptional(),
          kind: z
            .string()
            .default('analytics#profileFilterLink')
            .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
            .exactOptional(),
          profileRef: ProfileRefSchema.meta({
            description: 'View (Profile) for this link.',
          }).exactOptional(),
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
      .output(ProfileFilterLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
        }),
      )
      .output(ProfileFilterLinkSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
          filterRef: FilterRefSchema.meta({ description: 'Filter for this link.' }).exactOptional(),
          id: z.string().meta({ description: 'Profile filter link ID.' }).exactOptional(),
          kind: z
            .string()
            .default('analytics#profileFilterLink')
            .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
            .exactOptional(),
          profileRef: ProfileRefSchema.meta({
            description: 'View (Profile) for this link.',
          }).exactOptional(),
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
      .output(ProfileFilterLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          linkId: z.string(),
          filterRef: FilterRefSchema.meta({ description: 'Filter for this link.' }).exactOptional(),
          id: z.string().meta({ description: 'Profile filter link ID.' }).exactOptional(),
          kind: z
            .string()
            .default('analytics#profileFilterLink')
            .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
            .exactOptional(),
          profileRef: ProfileRefSchema.meta({
            description: 'View (Profile) for this link.',
          }).exactOptional(),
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
      .output(ProfileFilterLinkSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          'max-results': z.int().exactOptional(),
          'start-index': z.int().min(1).exactOptional(),
        }),
      )
      .output(UnsampledReportsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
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
            .meta({
              description: 'Resource type for an Analytics unsampled report.',
              readOnly: true,
            })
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
      .output(UnsampledReportSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          unsampledReportId: z.string(),
        }),
      )
      .output(UnsampledReportSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          profileId: z.string(),
          unsampledReportId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(RemarketingAudiencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        webPropertyId: z.string(),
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
    .output(RemarketingAudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          remarketingAudienceId: z.string(),
        }),
      )
      .output(RemarketingAudienceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          remarketingAudienceId: z.string(),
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
      .output(RemarketingAudienceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          remarketingAudienceId: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        z.object({
          alt: z.literal('json').exactOptional(),
          fields: z.string().exactOptional(),
          key: z.string().exactOptional(),
          oauth_token: z.string().exactOptional(),
          prettyPrint: z.boolean().exactOptional(),
          quotaUser: z.string().exactOptional(),
          userIp: z.string().exactOptional(),
          accountId: z.string(),
          webPropertyId: z.string(),
          remarketingAudienceId: z.string(),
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
      .output(RemarketingAudienceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementClientIdHashClientId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        kind: z.string().default('analytics#hashClientIdRequest').exactOptional(),
        webPropertyId: z.string().exactOptional(),
      }),
    )
    .output(HashClientIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementSegments: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        'max-results': z.int().exactOptional(),
        'start-index': z.int().min(1).exactOptional(),
      }),
    )
    .output(SegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
