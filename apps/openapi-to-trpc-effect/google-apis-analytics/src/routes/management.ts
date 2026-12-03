import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSummariesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdEntityUserLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityUserLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdEntityUserLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          entity: Schema.optionalKey(
            Schema.Struct({
              accountRef: Schema.optionalKey(
                AccountRefSchema.annotate({ description: 'Account for this link.' }),
              ),
              profileRef: Schema.optionalKey(
                ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
              ),
              webPropertyRef: Schema.optionalKey(
                WebPropertyRefSchema.annotate({ description: 'Web property for this link.' }),
              ),
            }).annotate({
              description:
                'Entity for this link. It can be an account, a web property, or a view (profile).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity user link ID' })),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#entityUserLink')),
          ).annotate({ description: 'Resource type for entity user link.' }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  readOnly: true,
                }),
              ),
              local: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Self link for this resource.' }),
          ),
          userRef: Schema.optionalKey(UserRefSchema.annotate({ description: 'User reference.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityUserLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdEntityUserLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          linkId: Schema.String,
          entity: Schema.optionalKey(
            Schema.Struct({
              accountRef: Schema.optionalKey(
                AccountRefSchema.annotate({ description: 'Account for this link.' }),
              ),
              profileRef: Schema.optionalKey(
                ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
              ),
              webPropertyRef: Schema.optionalKey(
                WebPropertyRefSchema.annotate({ description: 'Web property for this link.' }),
              ),
            }).annotate({
              description:
                'Entity for this link. It can be an account, a web property, or a view (profile).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity user link ID' })),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#entityUserLink')),
          ).annotate({ description: 'Resource type for entity user link.' }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  readOnly: true,
                }),
              ),
              local: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Self link for this resource.' }),
          ),
          userRef: Schema.optionalKey(UserRefSchema.annotate({ description: 'User reference.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityUserLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdEntityUserLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          linkId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FiltersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          advancedDetails: Schema.optionalKey(
            Schema.Struct({
              caseSensitive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if the filter expressions are case sensitive.',
                }),
              ),
              extractA: Schema.optionalKey(
                Schema.String.annotate({ description: 'Expression to extract from field A.' }),
              ),
              extractB: Schema.optionalKey(
                Schema.String.annotate({ description: 'Expression to extract from field B.' }),
              ),
              fieldA: Schema.optionalKey(Schema.String.annotate({ description: 'Field A.' })),
              fieldAIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              fieldARequired: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if field A is required to match.',
                }),
              ),
              fieldB: Schema.optionalKey(Schema.String.annotate({ description: 'Field B.' })),
              fieldBIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              fieldBRequired: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if field B is required to match.',
                }),
              ),
              outputConstructor: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Expression used to construct the output value.',
                }),
              ),
              outputToField: Schema.optionalKey(
                Schema.String.annotate({ description: 'Output field.' }),
              ),
              outputToFieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              overrideOutputField: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
                }),
              ),
            }).annotate({ description: 'Details for the filter of the type ADVANCED.' }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this filter was created.', readOnly: true }),
          ),
          excludeDetails: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description: 'Details for the filter of the type EXCLUDE.',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Filter ID.' })),
          includeDetails: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description: 'Details for the filter of the type INCLUDE.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#filter')),
          ).annotate({ description: 'Resource type for Analytics filter.', readOnly: true }),
          lowercaseDetails: Schema.optionalKey(
            Schema.Struct({
              field: Schema.optionalKey(
                Schema.String.annotate({ description: 'Field to use in the filter.' }),
              ),
              fieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
            }).annotate({ description: 'Details for the filter of the type LOWER.' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this filter.' })),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the account to which this filter belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#account')),
            ).annotate({ description: 'Value is "analytics#account".' }),
          }).annotate({
            description:
              'Parent link for this filter. Points to the account to which this filter belongs.',
          }),
          searchAndReplaceDetails: Schema.optionalKey(
            Schema.Struct({
              caseSensitive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Determines if the filter is case sensitive.',
                }),
              ),
              field: Schema.optionalKey(
                Schema.String.annotate({ description: 'Field to use in the filter.' }),
              ),
              fieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              replaceString: Schema.optionalKey(
                Schema.String.annotate({ description: 'Term to replace the search term with.' }),
              ),
              searchString: Schema.optionalKey(
                Schema.String.annotate({ description: 'Term to search.' }),
              ),
            }).annotate({ description: 'Details for the filter of the type SEARCH_AND_REPLACE.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for this filter.', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this filter was last modified.', readOnly: true }),
          ),
          uppercaseDetails: Schema.optionalKey(
            Schema.Struct({
              field: Schema.optionalKey(
                Schema.String.annotate({ description: 'Field to use in the filter.' }),
              ),
              fieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
            }).annotate({ description: 'Details for the filter of the type UPPER.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          filterId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          filterId: Schema.String,
          advancedDetails: Schema.optionalKey(
            Schema.Struct({
              caseSensitive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if the filter expressions are case sensitive.',
                }),
              ),
              extractA: Schema.optionalKey(
                Schema.String.annotate({ description: 'Expression to extract from field A.' }),
              ),
              extractB: Schema.optionalKey(
                Schema.String.annotate({ description: 'Expression to extract from field B.' }),
              ),
              fieldA: Schema.optionalKey(Schema.String.annotate({ description: 'Field A.' })),
              fieldAIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              fieldARequired: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if field A is required to match.',
                }),
              ),
              fieldB: Schema.optionalKey(Schema.String.annotate({ description: 'Field B.' })),
              fieldBIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              fieldBRequired: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if field B is required to match.',
                }),
              ),
              outputConstructor: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Expression used to construct the output value.',
                }),
              ),
              outputToField: Schema.optionalKey(
                Schema.String.annotate({ description: 'Output field.' }),
              ),
              outputToFieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              overrideOutputField: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
                }),
              ),
            }).annotate({ description: 'Details for the filter of the type ADVANCED.' }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this filter was created.', readOnly: true }),
          ),
          excludeDetails: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description: 'Details for the filter of the type EXCLUDE.',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Filter ID.' })),
          includeDetails: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description: 'Details for the filter of the type INCLUDE.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#filter')),
          ).annotate({ description: 'Resource type for Analytics filter.', readOnly: true }),
          lowercaseDetails: Schema.optionalKey(
            Schema.Struct({
              field: Schema.optionalKey(
                Schema.String.annotate({ description: 'Field to use in the filter.' }),
              ),
              fieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
            }).annotate({ description: 'Details for the filter of the type LOWER.' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this filter.' })),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the account to which this filter belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#account')),
            ).annotate({ description: 'Value is "analytics#account".' }),
          }).annotate({
            description:
              'Parent link for this filter. Points to the account to which this filter belongs.',
          }),
          searchAndReplaceDetails: Schema.optionalKey(
            Schema.Struct({
              caseSensitive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Determines if the filter is case sensitive.',
                }),
              ),
              field: Schema.optionalKey(
                Schema.String.annotate({ description: 'Field to use in the filter.' }),
              ),
              fieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              replaceString: Schema.optionalKey(
                Schema.String.annotate({ description: 'Term to replace the search term with.' }),
              ),
              searchString: Schema.optionalKey(
                Schema.String.annotate({ description: 'Term to search.' }),
              ),
            }).annotate({ description: 'Details for the filter of the type SEARCH_AND_REPLACE.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for this filter.', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this filter was last modified.', readOnly: true }),
          ),
          uppercaseDetails: Schema.optionalKey(
            Schema.Struct({
              field: Schema.optionalKey(
                Schema.String.annotate({ description: 'Field to use in the filter.' }),
              ),
              fieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
            }).annotate({ description: 'Details for the filter of the type UPPER.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          filterId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          filterId: Schema.String,
          advancedDetails: Schema.optionalKey(
            Schema.Struct({
              caseSensitive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if the filter expressions are case sensitive.',
                }),
              ),
              extractA: Schema.optionalKey(
                Schema.String.annotate({ description: 'Expression to extract from field A.' }),
              ),
              extractB: Schema.optionalKey(
                Schema.String.annotate({ description: 'Expression to extract from field B.' }),
              ),
              fieldA: Schema.optionalKey(Schema.String.annotate({ description: 'Field A.' })),
              fieldAIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              fieldARequired: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if field A is required to match.',
                }),
              ),
              fieldB: Schema.optionalKey(Schema.String.annotate({ description: 'Field B.' })),
              fieldBIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              fieldBRequired: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates if field B is required to match.',
                }),
              ),
              outputConstructor: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Expression used to construct the output value.',
                }),
              ),
              outputToField: Schema.optionalKey(
                Schema.String.annotate({ description: 'Output field.' }),
              ),
              outputToFieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              overrideOutputField: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
                }),
              ),
            }).annotate({ description: 'Details for the filter of the type ADVANCED.' }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this filter was created.', readOnly: true }),
          ),
          excludeDetails: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description: 'Details for the filter of the type EXCLUDE.',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Filter ID.' })),
          includeDetails: Schema.optionalKey(
            FilterExpressionSchema.annotate({
              description: 'Details for the filter of the type INCLUDE.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#filter')),
          ).annotate({ description: 'Resource type for Analytics filter.', readOnly: true }),
          lowercaseDetails: Schema.optionalKey(
            Schema.Struct({
              field: Schema.optionalKey(
                Schema.String.annotate({ description: 'Field to use in the filter.' }),
              ),
              fieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
            }).annotate({ description: 'Details for the filter of the type LOWER.' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this filter.' })),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the account to which this filter belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#account')),
            ).annotate({ description: 'Value is "analytics#account".' }),
          }).annotate({
            description:
              'Parent link for this filter. Points to the account to which this filter belongs.',
          }),
          searchAndReplaceDetails: Schema.optionalKey(
            Schema.Struct({
              caseSensitive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Determines if the filter is case sensitive.',
                }),
              ),
              field: Schema.optionalKey(
                Schema.String.annotate({ description: 'Field to use in the filter.' }),
              ),
              fieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
              replaceString: Schema.optionalKey(
                Schema.String.annotate({ description: 'Term to replace the search term with.' }),
              ),
              searchString: Schema.optionalKey(
                Schema.String.annotate({ description: 'Term to search.' }),
              ),
            }).annotate({ description: 'Details for the filter of the type SEARCH_AND_REPLACE.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for this filter.', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this filter was last modified.', readOnly: true }),
          ),
          uppercaseDetails: Schema.optionalKey(
            Schema.Struct({
              field: Schema.optionalKey(
                Schema.String.annotate({ description: 'Field to use in the filter.' }),
              ),
              fieldIndex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
                }),
              ),
            }).annotate({ description: 'Details for the filter of the type UPPER.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebproperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebpropertiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebproperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          childLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the list of views (profiles) for this web property.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#profiles')),
            ).annotate({
              description: 'Type of the parent link. Its value is "analytics#profiles".',
            }),
          }).annotate({
            description:
              'Child link for this web property. Points to the list of views (profiles) for this web property.',
          }),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this web property was created.', readOnly: true }),
          ),
          dataRetentionResetOnNewActivity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
            }),
          ),
          dataRetentionTtl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
            }),
          ),
          defaultProfileId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Default view (profile) ID.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
          ),
          industryVertical: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The industry vertical/category selected for this web property.',
            }),
          ),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal ID for this web property.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
          ).annotate({ description: 'Resource type for Analytics WebProperty.', readOnly: true }),
          level: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this web property.' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({ description: 'Link to the account for this web property.' }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#account')),
            ).annotate({
              description: 'Type of the parent link. Its value is "analytics#account".',
            }),
          }).annotate({
            description:
              'Parent link for this web property. Points to the account to which this web property belongs.',
          }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
                  readOnly: true,
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this web property.' }),
          ),
          profileCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'View (Profile) count for this web property.',
              readOnly: true,
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for this web property.', readOnly: true }),
          ),
          starred: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether this web property is starred or not.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time this web property was last modified.',
              readOnly: true,
            }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Website url for this web property.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebpropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebpropertySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          childLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the list of views (profiles) for this web property.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#profiles')),
            ).annotate({
              description: 'Type of the parent link. Its value is "analytics#profiles".',
            }),
          }).annotate({
            description:
              'Child link for this web property. Points to the list of views (profiles) for this web property.',
          }),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this web property was created.', readOnly: true }),
          ),
          dataRetentionResetOnNewActivity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
            }),
          ),
          dataRetentionTtl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
            }),
          ),
          defaultProfileId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Default view (profile) ID.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
          ),
          industryVertical: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The industry vertical/category selected for this web property.',
            }),
          ),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal ID for this web property.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
          ).annotate({ description: 'Resource type for Analytics WebProperty.', readOnly: true }),
          level: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this web property.' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({ description: 'Link to the account for this web property.' }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#account')),
            ).annotate({
              description: 'Type of the parent link. Its value is "analytics#account".',
            }),
          }).annotate({
            description:
              'Parent link for this web property. Points to the account to which this web property belongs.',
          }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
                  readOnly: true,
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this web property.' }),
          ),
          profileCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'View (Profile) count for this web property.',
              readOnly: true,
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for this web property.', readOnly: true }),
          ),
          starred: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether this web property is starred or not.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time this web property was last modified.',
              readOnly: true,
            }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Website url for this web property.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebpropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          childLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the list of views (profiles) for this web property.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#profiles')),
            ).annotate({
              description: 'Type of the parent link. Its value is "analytics#profiles".',
            }),
          }).annotate({
            description:
              'Child link for this web property. Points to the list of views (profiles) for this web property.',
          }),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this web property was created.', readOnly: true }),
          ),
          dataRetentionResetOnNewActivity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
            }),
          ),
          dataRetentionTtl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
            }),
          ),
          defaultProfileId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Default view (profile) ID.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
          ),
          industryVertical: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The industry vertical/category selected for this web property.',
            }),
          ),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal ID for this web property.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
          ).annotate({ description: 'Resource type for Analytics WebProperty.', readOnly: true }),
          level: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
              readOnly: true,
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this web property.' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({ description: 'Link to the account for this web property.' }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#account')),
            ).annotate({
              description: 'Type of the parent link. Its value is "analytics#account".',
            }),
          }).annotate({
            description:
              'Parent link for this web property. Points to the account to which this web property belongs.',
          }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
                  readOnly: true,
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this web property.' }),
          ),
          profileCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'View (Profile) count for this web property.',
              readOnly: true,
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for this web property.', readOnly: true }),
          ),
          starred: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether this web property is starred or not.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time this web property was last modified.',
              readOnly: true,
            }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Website url for this web property.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebpropertySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          'max-results': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomDataSourcesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadData:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            customDataSourceId: Schema.String,
            customDataImportUids: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'A list of upload UIDs.' }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            customDataSourceId: Schema.String,
            'max-results': Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ),
            'start-index': Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UploadsSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploads:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            customDataSourceId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UploadSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            customDataSourceId: Schema.String,
            uploadId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UploadSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomDimensionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating whether the custom dimension is active.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time the custom dimension was created.', readOnly: true }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Custom dimension ID.' })),
          index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Index of the custom dimension.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#customDimension')),
          ).annotate({
            description:
              'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the custom dimension.' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the property to which the custom dimension belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
            ).annotate({ description: 'Type of the parent link. Set to "analytics#webproperty".' }),
          }).annotate({
            description:
              'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
          }),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Link for the custom dimension',
              readOnly: true,
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time the custom dimension was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomDimensionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            customDimensionId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CustomDimensionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            customDimensionId: Schema.String,
            ignoreCustomDataSourceLinks: Schema.optionalKey(Schema.Boolean),
            active: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Boolean indicating whether the custom dimension is active.',
              }),
            ),
            created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time the custom dimension was created.', readOnly: true }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Custom dimension ID.' })),
            index: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Index of the custom dimension.',
                readOnly: true,
              }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#customDimension')),
            ).annotate({
              description:
                'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
              readOnly: true,
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the custom dimension.' }),
            ),
            parentLink: Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Link to the property to which the custom dimension belongs.',
                }),
              ),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
              ).annotate({
                description: 'Type of the parent link. Set to "analytics#webproperty".',
              }),
            }).annotate({
              description:
                'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
            }),
            scope: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
              }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link for the custom dimension',
                readOnly: true,
              }),
            ),
            updated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time the custom dimension was last modified.',
                readOnly: true,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CustomDimensionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            customDimensionId: Schema.String,
            ignoreCustomDataSourceLinks: Schema.optionalKey(Schema.Boolean),
            active: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Boolean indicating whether the custom dimension is active.',
              }),
            ),
            created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time the custom dimension was created.', readOnly: true }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Custom dimension ID.' })),
            index: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Index of the custom dimension.',
                readOnly: true,
              }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#customDimension')),
            ).annotate({
              description:
                'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
              readOnly: true,
            }),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the custom dimension.' }),
            ),
            parentLink: Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Link to the property to which the custom dimension belongs.',
                }),
              ),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
              ).annotate({
                description: 'Type of the parent link. Set to "analytics#webproperty".',
              }),
            }).annotate({
              description:
                'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
            }),
            scope: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
              }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link for the custom dimension',
                readOnly: true,
              }),
            ),
            updated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time the custom dimension was last modified.',
                readOnly: true,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CustomDimensionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating whether the custom metric is active.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time the custom metric was created.', readOnly: true }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Custom metric ID.' })),
          index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Index of the custom metric.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#customMetric')),
          ).annotate({
            description:
              'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
            readOnly: true,
          }),
          max_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Max value of custom metric.' }),
          ),
          min_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Min value of custom metric.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the custom metric.' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the property to which the custom metric belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
            ).annotate({ description: 'Type of the parent link. Set to "analytics#webproperty".' }),
          }).annotate({
            description:
              'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
          }),
          scope: Schema.optionalKey(
            Schema.String.annotate({ description: 'Scope of the custom metric: HIT or PRODUCT.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for the custom metric', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Data type of custom metric.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time the custom metric was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomMetricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          customMetricId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomMetricSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          customMetricId: Schema.String,
          ignoreCustomDataSourceLinks: Schema.optionalKey(Schema.Boolean),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating whether the custom metric is active.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time the custom metric was created.', readOnly: true }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Custom metric ID.' })),
          index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Index of the custom metric.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#customMetric')),
          ).annotate({
            description:
              'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
            readOnly: true,
          }),
          max_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Max value of custom metric.' }),
          ),
          min_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Min value of custom metric.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the custom metric.' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the property to which the custom metric belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
            ).annotate({ description: 'Type of the parent link. Set to "analytics#webproperty".' }),
          }).annotate({
            description:
              'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
          }),
          scope: Schema.optionalKey(
            Schema.String.annotate({ description: 'Scope of the custom metric: HIT or PRODUCT.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for the custom metric', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Data type of custom metric.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time the custom metric was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomMetricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          customMetricId: Schema.String,
          ignoreCustomDataSourceLinks: Schema.optionalKey(Schema.Boolean),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating whether the custom metric is active.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time the custom metric was created.', readOnly: true }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Custom metric ID.' })),
          index: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Index of the custom metric.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#customMetric')),
          ).annotate({
            description:
              'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
            readOnly: true,
          }),
          max_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Max value of custom metric.' }),
          ),
          min_value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Min value of custom metric.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the custom metric.' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the property to which the custom metric belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
            ).annotate({ description: 'Type of the parent link. Set to "analytics#webproperty".' }),
          }).annotate({
            description:
              'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
          }),
          scope: Schema.optionalKey(
            Schema.String.annotate({ description: 'Scope of the custom metric: HIT or PRODUCT.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for the custom metric', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Data type of custom metric.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time the custom metric was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomMetricSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityAdWordsLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          adWordsAccounts: Schema.optionalKey(
            Schema.Array(AdWordsAccountSchema).annotate({
              description:
                'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
            }),
          ),
          entity: Schema.optionalKey(
            Schema.Struct({ webPropertyRef: Schema.optionalKey(WebPropertyRefSchema) }).annotate({
              description: 'Web property being linked.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Entity Google Ads link ID' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#entityAdWordsLink')),
          ).annotate({ description: 'Resource type for entity Google Ads link.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the link. This field is required when creating a Google Ads link.',
            }),
          ),
          profileIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'IDs of linked Views (Profiles) represented as strings.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL link for this Google Analytics - Google Ads link.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityAdWordsLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            webPropertyAdWordsLinkId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(EntityAdWordsLinkSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            webPropertyAdWordsLinkId: Schema.String,
            adWordsAccounts: Schema.optionalKey(
              Schema.Array(AdWordsAccountSchema).annotate({
                description:
                  'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
              }),
            ),
            entity: Schema.optionalKey(
              Schema.Struct({ webPropertyRef: Schema.optionalKey(WebPropertyRefSchema) }).annotate({
                description: 'Web property being linked.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Entity Google Ads link ID' }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#entityAdWordsLink')),
            ).annotate({ description: 'Resource type for entity Google Ads link.' }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Name of the link. This field is required when creating a Google Ads link.',
              }),
            ),
            profileIds: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'IDs of linked Views (Profiles) represented as strings.',
              }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'URL link for this Google Analytics - Google Ads link.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(EntityAdWordsLinkSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            webPropertyAdWordsLinkId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            webPropertyAdWordsLinkId: Schema.String,
            adWordsAccounts: Schema.optionalKey(
              Schema.Array(AdWordsAccountSchema).annotate({
                description:
                  'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
              }),
            ),
            entity: Schema.optionalKey(
              Schema.Struct({ webPropertyRef: Schema.optionalKey(WebPropertyRefSchema) }).annotate({
                description: 'Web property being linked.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Entity Google Ads link ID' }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#entityAdWordsLink')),
            ).annotate({ description: 'Resource type for entity Google Ads link.' }),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Name of the link. This field is required when creating a Google Ads link.',
              }),
            ),
            profileIds: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'IDs of linked Views (Profiles) represented as strings.',
              }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'URL link for this Google Analytics - Google Ads link.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(EntityAdWordsLinkSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityUserLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          entity: Schema.optionalKey(
            Schema.Struct({
              accountRef: Schema.optionalKey(
                AccountRefSchema.annotate({ description: 'Account for this link.' }),
              ),
              profileRef: Schema.optionalKey(
                ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
              ),
              webPropertyRef: Schema.optionalKey(
                WebPropertyRefSchema.annotate({ description: 'Web property for this link.' }),
              ),
            }).annotate({
              description:
                'Entity for this link. It can be an account, a web property, or a view (profile).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity user link ID' })),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#entityUserLink')),
          ).annotate({ description: 'Resource type for entity user link.' }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  readOnly: true,
                }),
              ),
              local: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Self link for this resource.' }),
          ),
          userRef: Schema.optionalKey(UserRefSchema.annotate({ description: 'User reference.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityUserLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          linkId: Schema.String,
          entity: Schema.optionalKey(
            Schema.Struct({
              accountRef: Schema.optionalKey(
                AccountRefSchema.annotate({ description: 'Account for this link.' }),
              ),
              profileRef: Schema.optionalKey(
                ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
              ),
              webPropertyRef: Schema.optionalKey(
                WebPropertyRefSchema.annotate({ description: 'Web property for this link.' }),
              ),
            }).annotate({
              description:
                'Entity for this link. It can be an account, a web property, or a view (profile).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity user link ID' })),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#entityUserLink')),
          ).annotate({ description: 'Resource type for entity user link.' }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                  readOnly: true,
                }),
              ),
              local: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Self link for this resource.' }),
          ),
          userRef: Schema.optionalKey(UserRefSchema.annotate({ description: 'User reference.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityUserLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          linkId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          botFilteringEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether bot filtering is enabled for this view (profile).',
            }),
          ),
          childLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the list of goals for this view (profile).',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#goals')),
            ).annotate({ description: 'Value is "analytics#goals".' }),
          }).annotate({
            description:
              'Child link for this view (profile). Points to the list of goals for this view (profile).',
          }),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this view (profile) was created.', readOnly: true }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
            }),
          ),
          defaultPage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Default page for this view (profile).' }),
          ),
          eCommerceTracking: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether ecommerce tracking is enabled for this view (profile).',
            }),
          ),
          enhancedECommerceTracking: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
            }),
          ),
          excludeQueryParameters: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The query parameters that are excluded from this view (profile).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'View (Profile) ID.' })),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal ID for the web property to which this view (profile) belongs.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
          ).annotate({
            description: 'Resource type for Analytics view (profile).',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this view (profile).' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the web property to which this view (profile) belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
            ).annotate({ description: 'Value is "analytics#webproperty".' }),
          }).annotate({
            description:
              'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
          }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
                  readOnly: true,
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this view (profile).' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Link for this view (profile).',
              readOnly: true,
            }),
          ),
          siteSearchCategoryParameters: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Site search category parameters for this view (profile).',
            }),
          ),
          siteSearchQueryParameters: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The site search query parameters for this view (profile).',
            }),
          ),
          starred: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether this view (profile) is starred or not.',
            }),
          ),
          stripSiteSearchCategoryParameters: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
            }),
          ),
          stripSiteSearchQueryParameters: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'View (Profile) type. Supported types: WEB or APP.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time this view (profile) was last modified.',
              readOnly: true,
            }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Website URL for this view (profile).' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
          botFilteringEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether bot filtering is enabled for this view (profile).',
            }),
          ),
          childLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the list of goals for this view (profile).',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#goals')),
            ).annotate({ description: 'Value is "analytics#goals".' }),
          }).annotate({
            description:
              'Child link for this view (profile). Points to the list of goals for this view (profile).',
          }),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this view (profile) was created.', readOnly: true }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
            }),
          ),
          defaultPage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Default page for this view (profile).' }),
          ),
          eCommerceTracking: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether ecommerce tracking is enabled for this view (profile).',
            }),
          ),
          enhancedECommerceTracking: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
            }),
          ),
          excludeQueryParameters: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The query parameters that are excluded from this view (profile).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'View (Profile) ID.' })),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal ID for the web property to which this view (profile) belongs.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
          ).annotate({
            description: 'Resource type for Analytics view (profile).',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this view (profile).' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the web property to which this view (profile) belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
            ).annotate({ description: 'Value is "analytics#webproperty".' }),
          }).annotate({
            description:
              'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
          }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
                  readOnly: true,
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this view (profile).' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Link for this view (profile).',
              readOnly: true,
            }),
          ),
          siteSearchCategoryParameters: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Site search category parameters for this view (profile).',
            }),
          ),
          siteSearchQueryParameters: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The site search query parameters for this view (profile).',
            }),
          ),
          starred: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether this view (profile) is starred or not.',
            }),
          ),
          stripSiteSearchCategoryParameters: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
            }),
          ),
          stripSiteSearchQueryParameters: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'View (Profile) type. Supported types: WEB or APP.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time this view (profile) was last modified.',
              readOnly: true,
            }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Website URL for this view (profile).' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
          botFilteringEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether bot filtering is enabled for this view (profile).',
            }),
          ),
          childLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the list of goals for this view (profile).',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#goals')),
            ).annotate({ description: 'Value is "analytics#goals".' }),
          }).annotate({
            description:
              'Child link for this view (profile). Points to the list of goals for this view (profile).',
          }),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this view (profile) was created.', readOnly: true }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
            }),
          ),
          defaultPage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Default page for this view (profile).' }),
          ),
          eCommerceTracking: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether ecommerce tracking is enabled for this view (profile).',
            }),
          ),
          enhancedECommerceTracking: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
            }),
          ),
          excludeQueryParameters: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The query parameters that are excluded from this view (profile).',
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'View (Profile) ID.' })),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal ID for the web property to which this view (profile) belongs.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
          ).annotate({
            description: 'Resource type for Analytics view (profile).',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of this view (profile).' }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the web property to which this view (profile) belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
            ).annotate({ description: 'Value is "analytics#webproperty".' }),
          }).annotate({
            description:
              'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
          }),
          permissions: Schema.optionalKey(
            Schema.Struct({
              effective: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
                  readOnly: true,
                }),
              ),
            }).annotate({ description: 'Permissions the user has for this view (profile).' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Link for this view (profile).',
              readOnly: true,
            }),
          ),
          siteSearchCategoryParameters: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Site search category parameters for this view (profile).',
            }),
          ),
          siteSearchQueryParameters: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The site search query parameters for this view (profile).',
            }),
          ),
          starred: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether this view (profile) is starred or not.',
            }),
          ),
          stripSiteSearchCategoryParameters: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
            }),
          ),
          stripSiteSearchQueryParameters: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'View (Profile) type. Supported types: WEB or APP.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time this view (profile) was last modified.',
              readOnly: true,
            }),
          ),
          websiteUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Website URL for this view (profile).' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            'start-index': Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(EntityUserLinksSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinks:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            entity: Schema.optionalKey(
              Schema.Struct({
                accountRef: Schema.optionalKey(
                  AccountRefSchema.annotate({ description: 'Account for this link.' }),
                ),
                profileRef: Schema.optionalKey(
                  ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
                ),
                webPropertyRef: Schema.optionalKey(
                  WebPropertyRefSchema.annotate({ description: 'Web property for this link.' }),
                ),
              }).annotate({
                description:
                  'Entity for this link. It can be an account, a web property, or a view (profile).',
              }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity user link ID' })),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#entityUserLink')),
            ).annotate({ description: 'Resource type for entity user link.' }),
            permissions: Schema.optionalKey(
              Schema.Struct({
                effective: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                    readOnly: true,
                  }),
                ),
                local: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                  }),
                ),
              }).annotate({ description: 'Permissions the user has for this entity.' }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({ description: 'Self link for this resource.' }),
            ),
            userRef: Schema.optionalKey(UserRefSchema.annotate({ description: 'User reference.' })),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(EntityUserLinkSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            linkId: Schema.String,
            entity: Schema.optionalKey(
              Schema.Struct({
                accountRef: Schema.optionalKey(
                  AccountRefSchema.annotate({ description: 'Account for this link.' }),
                ),
                profileRef: Schema.optionalKey(
                  ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
                ),
                webPropertyRef: Schema.optionalKey(
                  WebPropertyRefSchema.annotate({ description: 'Web property for this link.' }),
                ),
              }).annotate({
                description:
                  'Entity for this link. It can be an account, a web property, or a view (profile).',
              }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity user link ID' })),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#entityUserLink')),
            ).annotate({ description: 'Resource type for entity user link.' }),
            permissions: Schema.optionalKey(
              Schema.Struct({
                effective: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
                    readOnly: true,
                  }),
                ),
                local: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
                  }),
                ),
              }).annotate({ description: 'Permissions the user has for this entity.' }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({ description: 'Self link for this resource.' }),
            ),
            userRef: Schema.optionalKey(UserRefSchema.annotate({ description: 'User reference.' })),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(EntityUserLinkSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            linkId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time the experiment was created. This field is read-only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Notes about this experiment.' }),
          ),
          editableInGaUi: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
            }),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
            }),
          ),
          equalWeighting: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Experiment ID. Required for patch and update. Disallowed for create.',
            }),
          ),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Internal ID for the web property to which this experiment belongs. This field is read-only.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#experiment')),
          ).annotate({
            description: 'Resource type for an Analytics experiment. This field is read-only.',
          }),
          minimumExperimentLengthInDays: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
            }),
          ),
          objectiveMetric: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
            }),
          ),
          optimizationType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
            }),
          ),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Link to the view (profile) to which this experiment belongs. This field is read-only.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
            ).annotate({ description: 'Value is "analytics#profile". This field is read-only.' }),
          }).annotate({
            description:
              'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
          }),
          reasonExperimentEnded: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
            }),
          ),
          rewriteVariationUrlsAsOriginal: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Link for this experiment. This field is read-only.',
            }),
          ),
          servingFramework: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
            }),
          ),
          snippet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The snippet of code to include on the control page(s). This field is read-only.',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
            }),
          ),
          trafficCoverage: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time the experiment was last modified. This field is read-only.',
            }),
          ),
          variations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                  }),
                ),
                weight: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                  }),
                ),
                won: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
            }),
          ),
          winnerConfidenceLevel: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
            }),
          ),
          winnerFound: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            experimentId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ExperimentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            experimentId: Schema.String,
            created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time the experiment was created. This field is read-only.',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Notes about this experiment.' }),
            ),
            editableInGaUi: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
              }),
            ),
            endTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
              }),
            ),
            equalWeighting: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Experiment ID. Required for patch and update. Disallowed for create.',
              }),
            ),
            internalWebPropertyId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Internal ID for the web property to which this experiment belongs. This field is read-only.',
              }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#experiment')),
            ).annotate({
              description: 'Resource type for an Analytics experiment. This field is read-only.',
            }),
            minimumExperimentLengthInDays: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
              }),
            ),
            objectiveMetric: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
              }),
            ),
            optimizationType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
              }),
            ),
            parentLink: Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Link to the view (profile) to which this experiment belongs. This field is read-only.',
                }),
              ),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
              ).annotate({ description: 'Value is "analytics#profile". This field is read-only.' }),
            }).annotate({
              description:
                'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
            }),
            reasonExperimentEnded: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
              }),
            ),
            rewriteVariationUrlsAsOriginal: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
              }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link for this experiment. This field is read-only.',
              }),
            ),
            servingFramework: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
              }),
            ),
            snippet: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The snippet of code to include on the control page(s). This field is read-only.',
              }),
            ),
            startTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
              }),
            ),
            trafficCoverage: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
              }),
            ),
            updated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time the experiment was last modified. This field is read-only.',
              }),
            ),
            variations: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                    }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                    }),
                  ),
                  weight: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                    }),
                  ),
                  won: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
              }),
            ),
            winnerConfidenceLevel: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
              }),
            ),
            winnerFound: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ExperimentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            experimentId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            experimentId: Schema.String,
            created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time the experiment was created. This field is read-only.',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Notes about this experiment.' }),
            ),
            editableInGaUi: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
              }),
            ),
            endTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
              }),
            ),
            equalWeighting: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Experiment ID. Required for patch and update. Disallowed for create.',
              }),
            ),
            internalWebPropertyId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Internal ID for the web property to which this experiment belongs. This field is read-only.',
              }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#experiment')),
            ).annotate({
              description: 'Resource type for an Analytics experiment. This field is read-only.',
            }),
            minimumExperimentLengthInDays: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
              }),
            ),
            objectiveMetric: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
              }),
            ),
            optimizationType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
              }),
            ),
            parentLink: Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Link to the view (profile) to which this experiment belongs. This field is read-only.',
                }),
              ),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
              ).annotate({ description: 'Value is "analytics#profile". This field is read-only.' }),
            }).annotate({
              description:
                'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
            }),
            reasonExperimentEnded: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
              }),
            ),
            rewriteVariationUrlsAsOriginal: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
              }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link for this experiment. This field is read-only.',
              }),
            ),
            servingFramework: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
              }),
            ),
            snippet: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The snippet of code to include on the control page(s). This field is read-only.',
              }),
            ),
            startTime: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
              }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
              }),
            ),
            trafficCoverage: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
              }),
            ),
            updated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time the experiment was last modified. This field is read-only.',
              }),
            ),
            variations: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                    }),
                  ),
                  status: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                    }),
                  ),
                  weight: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                    }),
                  ),
                  won: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
              }),
            ),
            winnerConfidenceLevel: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
              }),
            ),
            winnerFound: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ExperimentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoalsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Determines whether this goal is active.' }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this goal was created.' }),
          ),
          eventDetails: Schema.optionalKey(
            Schema.Struct({
              eventConditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    comparisonType: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                      }),
                    ),
                    comparisonValue: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Value used for this comparison.' }),
                    ),
                    expression: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Expression used for this match.' }),
                    ),
                    matchType: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                      }),
                    ),
                  }),
                ).annotate({ description: 'List of event conditions.' }),
              ),
              useEventValue: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Determines if the event value should be used as the value for this goal.',
                }),
              ),
            }).annotate({ description: 'Details for the goal of the type EVENT.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Goal ID.' })),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal ID for the web property to which this goal belongs.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#goal')),
          ).annotate({ description: 'Resource type for an Analytics goal.' }),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Goal name.' })),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the view (profile) to which this goal belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
            ).annotate({ description: 'Value is "analytics#profile".' }),
          }).annotate({
            description:
              'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
          }),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for this goal.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this goal was last modified.' }),
          ),
          urlDestinationDetails: Schema.optionalKey(
            Schema.Struct({
              caseSensitive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Determines if the goal URL must exactly match the capitalization of visited URLs.',
                }),
              ),
              firstStepRequired: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Determines if the first step in this goal is required.',
                }),
              ),
              matchType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
                }),
              ),
              steps: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String.annotate({ description: 'Step name.' })),
                    number: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: 'Step number.',
                      }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'URL for this step.' }),
                    ),
                  }),
                ).annotate({ description: 'List of steps configured for this goal funnel.' }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: 'URL for this goal.' }),
              ),
            }).annotate({ description: 'Details for the goal of the type URL_DESTINATION.' }),
          ),
          value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Goal value.' }),
          ),
          visitNumPagesDetails: Schema.optionalKey(
            Schema.Struct({
              comparisonType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
                }),
              ),
              comparisonValue: Schema.optionalKey(
                Schema.String.annotate({ description: 'Value used for this comparison.' }),
              ),
            }).annotate({ description: 'Details for the goal of the type VISIT_NUM_PAGES.' }),
          ),
          visitTimeOnSiteDetails: Schema.optionalKey(
            Schema.Struct({
              comparisonType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
                }),
              ),
              comparisonValue: Schema.optionalKey(
                Schema.String.annotate({ description: 'Value used for this comparison.' }),
              ),
            }).annotate({ description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
          goalId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          profileId: Schema.String,
          goalId: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Determines whether this goal is active.' }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this goal was created.' }),
          ),
          eventDetails: Schema.optionalKey(
            Schema.Struct({
              eventConditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    comparisonType: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                      }),
                    ),
                    comparisonValue: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Value used for this comparison.' }),
                    ),
                    expression: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Expression used for this match.' }),
                    ),
                    matchType: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                      }),
                    ),
                  }),
                ).annotate({ description: 'List of event conditions.' }),
              ),
              useEventValue: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Determines if the event value should be used as the value for this goal.',
                }),
              ),
            }).annotate({ description: 'Details for the goal of the type EVENT.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Goal ID.' })),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal ID for the web property to which this goal belongs.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#goal')),
          ).annotate({ description: 'Resource type for an Analytics goal.' }),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Goal name.' })),
          parentLink: Schema.Struct({
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link to the view (profile) to which this goal belongs.',
              }),
            ),
            type: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
            ).annotate({ description: 'Value is "analytics#profile".' }),
          }).annotate({
            description:
              'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
          }),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Link for this goal.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Time this goal was last modified.' }),
          ),
          urlDestinationDetails: Schema.optionalKey(
            Schema.Struct({
              caseSensitive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Determines if the goal URL must exactly match the capitalization of visited URLs.',
                }),
              ),
              firstStepRequired: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Determines if the first step in this goal is required.',
                }),
              ),
              matchType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
                }),
              ),
              steps: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String.annotate({ description: 'Step name.' })),
                    number: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt32()).annotate({
                        description: 'Step number.',
                      }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ description: 'URL for this step.' }),
                    ),
                  }),
                ).annotate({ description: 'List of steps configured for this goal funnel.' }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: 'URL for this goal.' }),
              ),
            }).annotate({ description: 'Details for the goal of the type URL_DESTINATION.' }),
          ),
          value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Goal value.' }),
          ),
          visitNumPagesDetails: Schema.optionalKey(
            Schema.Struct({
              comparisonType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
                }),
              ),
              comparisonValue: Schema.optionalKey(
                Schema.String.annotate({ description: 'Value used for this comparison.' }),
              ),
            }).annotate({ description: 'Details for the goal of the type VISIT_NUM_PAGES.' }),
          ),
          visitTimeOnSiteDetails: Schema.optionalKey(
            Schema.Struct({
              comparisonType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
                }),
              ),
              comparisonValue: Schema.optionalKey(
                Schema.String.annotate({ description: 'Value used for this comparison.' }),
              ),
            }).annotate({ description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            goalId: Schema.String,
            active: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Determines whether this goal is active.' }),
            ),
            created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time this goal was created.' }),
            ),
            eventDetails: Schema.optionalKey(
              Schema.Struct({
                eventConditions: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      comparisonType: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                        }),
                      ),
                      comparisonValue: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Value used for this comparison.' }),
                      ),
                      expression: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Expression used for this match.' }),
                      ),
                      matchType: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'List of event conditions.' }),
                ),
                useEventValue: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Determines if the event value should be used as the value for this goal.',
                  }),
                ),
              }).annotate({ description: 'Details for the goal of the type EVENT.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Goal ID.' })),
            internalWebPropertyId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Internal ID for the web property to which this goal belongs.',
              }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#goal')),
            ).annotate({ description: 'Resource type for an Analytics goal.' }),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Goal name.' })),
            parentLink: Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Link to the view (profile) to which this goal belongs.',
                }),
              ),
              type: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
              ).annotate({ description: 'Value is "analytics#profile".' }),
            }).annotate({
              description:
                'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
            }),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({ description: 'Link for this goal.' }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
              }),
            ),
            updated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Time this goal was last modified.' }),
            ),
            urlDestinationDetails: Schema.optionalKey(
              Schema.Struct({
                caseSensitive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Determines if the goal URL must exactly match the capitalization of visited URLs.',
                  }),
                ),
                firstStepRequired: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Determines if the first step in this goal is required.',
                  }),
                ),
                matchType: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
                  }),
                ),
                steps: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Step name.' }),
                      ),
                      number: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt32()).annotate({
                          description: 'Step number.',
                        }),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.annotate({ description: 'URL for this step.' }),
                      ),
                    }),
                  ).annotate({ description: 'List of steps configured for this goal funnel.' }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL for this goal.' }),
                ),
              }).annotate({ description: 'Details for the goal of the type URL_DESTINATION.' }),
            ),
            value: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Goal value.' }),
            ),
            visitNumPagesDetails: Schema.optionalKey(
              Schema.Struct({
                comparisonType: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
                  }),
                ),
                comparisonValue: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Value used for this comparison.' }),
                ),
              }).annotate({ description: 'Details for the goal of the type VISIT_NUM_PAGES.' }),
            ),
            visitTimeOnSiteDetails: Schema.optionalKey(
              Schema.Struct({
                comparisonType: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
                  }),
                ),
                comparisonValue: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Value used for this comparison.' }),
                ),
              }).annotate({ description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(GoalSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            'start-index': Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ProfileFilterLinksSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinks:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            filterRef: Schema.optionalKey(
              FilterRefSchema.annotate({ description: 'Filter for this link.' }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Profile filter link ID.' }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#profileFilterLink')),
            ).annotate({ description: 'Resource type for Analytics filter.', readOnly: true }),
            profileRef: Schema.optionalKey(
              ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
            ),
            rank: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
              }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link for this profile filter link.',
                readOnly: true,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ProfileFilterLinkSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            linkId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ProfileFilterLinkSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            linkId: Schema.String,
            filterRef: Schema.optionalKey(
              FilterRefSchema.annotate({ description: 'Filter for this link.' }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Profile filter link ID.' }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#profileFilterLink')),
            ).annotate({ description: 'Resource type for Analytics filter.', readOnly: true }),
            profileRef: Schema.optionalKey(
              ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
            ),
            rank: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
              }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link for this profile filter link.',
                readOnly: true,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ProfileFilterLinkSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            linkId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            linkId: Schema.String,
            filterRef: Schema.optionalKey(
              FilterRefSchema.annotate({ description: 'Filter for this link.' }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Profile filter link ID.' }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#profileFilterLink')),
            ).annotate({ description: 'Resource type for Analytics filter.', readOnly: true }),
            profileRef: Schema.optionalKey(
              ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
            ),
            rank: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
              }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link for this profile filter link.',
                readOnly: true,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ProfileFilterLinkSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            'start-index': Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UnsampledReportsSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReports:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            cloudStorageDownloadDetails: Schema.optionalKey(
              Schema.Struct({
                bucketId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Id of the bucket the file object is stored in.',
                  }),
                ),
                objectId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Id of the file object containing the report data.',
                  }),
                ),
              }).annotate({
                description: 'Download details for a file stored in Google Cloud Storage.',
                readOnly: true,
              }),
            ),
            created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time this unsampled report was created.',
                readOnly: true,
              }),
            ),
            dimensions: Schema.optionalKey(
              Schema.String.annotate({ description: 'The dimensions for the unsampled report.' }),
            ),
            downloadType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
                readOnly: true,
              }),
            ),
            driveDownloadDetails: Schema.optionalKey(
              Schema.Struct({
                documentId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Id of the document/file containing the report data.',
                  }),
                ),
              }).annotate({
                description: 'Download details for a file stored in Google Drive.',
                readOnly: true,
              }),
            ),
            'end-date': Schema.optionalKey(
              Schema.String.annotate({ description: 'The end date for the unsampled report.' }),
            ),
            filters: Schema.optionalKey(
              Schema.String.annotate({ description: 'The filters for the unsampled report.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Unsampled report ID.' })),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#unsampledReport')),
            ).annotate({
              description: 'Resource type for an Analytics unsampled report.',
              readOnly: true,
            }),
            metrics: Schema.optionalKey(
              Schema.String.annotate({ description: 'The metrics for the unsampled report.' }),
            ),
            segment: Schema.optionalKey(
              Schema.String.annotate({ description: 'The segment for the unsampled report.' }),
            ),
            selfLink: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Link for this unsampled report.',
                readOnly: true,
              }),
            ),
            'start-date': Schema.optionalKey(
              Schema.String.annotate({ description: 'The start date for the unsampled report.' }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
                readOnly: true,
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'Title of the unsampled report.' }),
            ),
            updated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time this unsampled report was last modified.',
                readOnly: true,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UnsampledReportSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            unsampledReportId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UnsampledReportSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            profileId: Schema.String,
            unsampledReportId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingAudiencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          accountId: Schema.String,
          webPropertyId: Schema.String,
          audienceDefinition: Schema.optionalKey(
            Schema.Struct({
              includeConditions: Schema.optionalKey(
                IncludeConditionsSchema.annotate({
                  description: 'Defines the conditions to include users to the audience.',
                }),
              ),
            }).annotate({
              description:
                'The simple audience definition that will cause a user to be added to an audience.',
            }),
          ),
          audienceType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of audience, either SIMPLE or STATE_BASED.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time this remarketing audience was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of this remarketing audience.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Remarketing Audience ID.' }),
          ),
          internalWebPropertyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Internal ID for the web property to which this remarketing audience belongs.',
              readOnly: true,
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#remarketingAudience')),
          ).annotate({ description: 'Collection type.' }),
          linkedAdAccounts: Schema.optionalKey(
            Schema.Array(LinkedForeignAccountSchema).annotate({
              description:
                'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
            }),
          ),
          linkedViews: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The views (profiles) that this remarketing audience is linked to.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of this remarketing audience.' }),
          ),
          stateBasedAudienceDefinition: Schema.optionalKey(
            Schema.Struct({
              excludeConditions: Schema.optionalKey(
                Schema.Struct({
                  exclusionDuration: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Whether to make the exclusion TEMPORARY or PERMANENT.',
                    }),
                  ),
                  segment: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The segment condition that will cause a user to be removed from an audience.',
                    }),
                  ),
                }).annotate({
                  description: 'Defines the conditions to exclude users from the audience.',
                }),
              ),
              includeConditions: Schema.optionalKey(
                IncludeConditionsSchema.annotate({
                  description: 'Defines the conditions to include users to the audience.',
                }),
              ),
            }).annotate({
              description:
                'A state based audience definition that will cause a user to be added or removed from an audience.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Time this remarketing audience was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemarketingAudienceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            remarketingAudienceId: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(RemarketingAudienceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            remarketingAudienceId: Schema.String,
            audienceDefinition: Schema.optionalKey(
              Schema.Struct({
                includeConditions: Schema.optionalKey(
                  IncludeConditionsSchema.annotate({
                    description: 'Defines the conditions to include users to the audience.',
                  }),
                ),
              }).annotate({
                description:
                  'The simple audience definition that will cause a user to be added to an audience.',
              }),
            ),
            audienceType: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The type of audience, either SIMPLE or STATE_BASED.',
              }),
            ),
            created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time this remarketing audience was created.',
                readOnly: true,
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of this remarketing audience.',
                readOnly: true,
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Remarketing Audience ID.' }),
            ),
            internalWebPropertyId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Internal ID for the web property to which this remarketing audience belongs.',
                readOnly: true,
              }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#remarketingAudience')),
            ).annotate({ description: 'Collection type.' }),
            linkedAdAccounts: Schema.optionalKey(
              Schema.Array(LinkedForeignAccountSchema).annotate({
                description:
                  'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
              }),
            ),
            linkedViews: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'The views (profiles) that this remarketing audience is linked to.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of this remarketing audience.' }),
            ),
            stateBasedAudienceDefinition: Schema.optionalKey(
              Schema.Struct({
                excludeConditions: Schema.optionalKey(
                  Schema.Struct({
                    exclusionDuration: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Whether to make the exclusion TEMPORARY or PERMANENT.',
                      }),
                    ),
                    segment: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The segment condition that will cause a user to be removed from an audience.',
                      }),
                    ),
                  }).annotate({
                    description: 'Defines the conditions to exclude users from the audience.',
                  }),
                ),
                includeConditions: Schema.optionalKey(
                  IncludeConditionsSchema.annotate({
                    description: 'Defines the conditions to include users to the audience.',
                  }),
                ),
              }).annotate({
                description:
                  'A state based audience definition that will cause a user to be added or removed from an audience.',
              }),
            ),
            updated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time this remarketing audience was last modified.',
                readOnly: true,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(RemarketingAudienceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            remarketingAudienceId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            alt: Schema.optionalKey(Schema.Literal('json')),
            fields: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            oauth_token: Schema.optionalKey(Schema.String),
            prettyPrint: Schema.optionalKey(Schema.Boolean),
            quotaUser: Schema.optionalKey(Schema.String),
            userIp: Schema.optionalKey(Schema.String),
            accountId: Schema.String,
            webPropertyId: Schema.String,
            remarketingAudienceId: Schema.String,
            audienceDefinition: Schema.optionalKey(
              Schema.Struct({
                includeConditions: Schema.optionalKey(
                  IncludeConditionsSchema.annotate({
                    description: 'Defines the conditions to include users to the audience.',
                  }),
                ),
              }).annotate({
                description:
                  'The simple audience definition that will cause a user to be added to an audience.',
              }),
            ),
            audienceType: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The type of audience, either SIMPLE or STATE_BASED.',
              }),
            ),
            created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time this remarketing audience was created.',
                readOnly: true,
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of this remarketing audience.',
                readOnly: true,
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Remarketing Audience ID.' }),
            ),
            internalWebPropertyId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Internal ID for the web property to which this remarketing audience belongs.',
                readOnly: true,
              }),
            ),
            kind: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('analytics#remarketingAudience')),
            ).annotate({ description: 'Collection type.' }),
            linkedAdAccounts: Schema.optionalKey(
              Schema.Array(LinkedForeignAccountSchema).annotate({
                description:
                  'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
              }),
            ),
            linkedViews: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'The views (profiles) that this remarketing audience is linked to.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of this remarketing audience.' }),
            ),
            stateBasedAudienceDefinition: Schema.optionalKey(
              Schema.Struct({
                excludeConditions: Schema.optionalKey(
                  Schema.Struct({
                    exclusionDuration: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Whether to make the exclusion TEMPORARY or PERMANENT.',
                      }),
                    ),
                    segment: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The segment condition that will cause a user to be removed from an audience.',
                      }),
                    ),
                  }).annotate({
                    description: 'Defines the conditions to exclude users from the audience.',
                  }),
                ),
                includeConditions: Schema.optionalKey(
                  IncludeConditionsSchema.annotate({
                    description: 'Defines the conditions to include users to the audience.',
                  }),
                ),
              }).annotate({
                description:
                  'A state based audience definition that will cause a user to be added or removed from an audience.',
              }),
            ),
            updated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Time this remarketing audience was last modified.',
                readOnly: true,
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(RemarketingAudienceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postManagementClientIdHashClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          clientId: Schema.optionalKey(Schema.String),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('analytics#hashClientIdRequest')),
          ),
          webPropertyId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HashClientIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagementSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'start-index': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
