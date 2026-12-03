import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuditLoggingSettingsSchema,
  CheckAccessResponseSchema,
  ContextAttributeSchema,
  CustomerSettingsSchema,
  DataSourceRestrictionSchema,
  DebugOptionsSchema,
  FacetOptionsSchema,
  GSuitePrincipalSchema,
  GetCustomerIndexStatsResponseSchema,
  GetCustomerQueryStatsResponseSchema,
  GetCustomerSearchApplicationStatsResponseSchema,
  GetCustomerSessionStatsResponseSchema,
  GetCustomerUserStatsResponseSchema,
  GetDataSourceIndexStatsResponseSchema,
  GetSearchApplicationQueryStatsResponseSchema,
  GetSearchApplicationSessionStatsResponseSchema,
  GetSearchApplicationUserStatsResponseSchema,
  IndexItemOptionsSchema,
  ItemSchema,
  ListDataSourceResponseSchema,
  ListItemNamesForUnmappedIdentityResponseSchema,
  ListItemsResponseSchema,
  ListOperationsResponseSchema,
  ListQuerySourcesResponseSchema,
  ListSearchApplicationsResponseSchema,
  ListUnmappedIdentitiesResponseSchema,
  MediaSchema,
  OperationSchema,
  PollItemsResponseSchema,
  PushItemSchema,
  QueryInterpretationConfigSchema,
  QueryInterpretationOptionsSchema,
  RequestOptionsSchema,
  SchemaSchema,
  ScoringConfigSchema,
  SearchApplicationSchema,
  SearchItemsByViewUrlResponseSchema,
  SearchResponseSchema,
  SortOptionsSchema,
  SourceConfigSchema,
  SuggestResponseSchema,
  UploadItemRefSchema,
  VPCSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1DebugNameItemsSearchByViewUrl: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        debugOptions: DebugOptionsSchema.meta({
          description: 'Common debug options.',
        }).exactOptional(),
        pageToken: z
          .string()
          .meta({
            description: 'The next_page_token value returned from a previous request, if any.',
          })
          .exactOptional(),
        viewUrl: z
          .string()
          .meta({
            description:
              'Specify the full view URL to find the corresponding item. The maximum length is 2048 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(SearchItemsByViewUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebugNameCheckAccess: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
        groupResourceName: z
          .string()
          .meta({
            description:
              'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
          })
          .exactOptional(),
        gsuitePrincipal: GSuitePrincipalSchema.meta({
          description: 'This principal is a Google Workspace user, group or domain.',
        }).exactOptional(),
        userResourceName: z
          .string()
          .meta({
            description:
              'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
          })
          .exactOptional(),
      }),
    )
    .output(CheckAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebugParentItemsForunmappedidentity: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
        groupResourceName: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        userResourceName: z.string().exactOptional(),
      }),
    )
    .output(ListItemNamesForUnmappedIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebugParentUnmappedids: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        resolutionStatusCode: z
          .enum([
            'CODE_UNSPECIFIED',
            'NOT_FOUND',
            'IDENTITY_SOURCE_NOT_FOUND',
            'IDENTITY_SOURCE_MISCONFIGURED',
            'TOO_MANY_MAPPINGS_FOUND',
            'INTERNAL_ERROR',
          ])
          .exactOptional(),
      }),
    )
    .output(ListUnmappedIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        connectorName: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
      }),
    )
    .output(ItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IndexingName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        connectorName: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
        mode: z.enum(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS']).exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingNameItems: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        brief: z.boolean().exactOptional(),
        connectorName: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsDeleteQueueItems: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.meta({
          description: 'Common debug options.',
        }).exactOptional(),
        queue: z
          .string()
          .meta({ description: 'The name of a queue to delete items from.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsPoll: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.meta({
          description: 'Common debug options.',
        }).exactOptional(),
        limit: z
          .int32()
          .meta({
            description:
              'Maximum number of items to return. The maximum value is 100 and the default value is 20.',
          })
          .exactOptional(),
        queue: z
          .string()
          .meta({
            description:
              "Queue name to fetch items from. If unspecified, PollItems will fetch from 'default' queue. The maximum length is 100 characters.",
          })
          .exactOptional(),
        statusCodes: z
          .array(z.enum(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED']))
          .meta({ description: 'Limit the items polled to the ones with these statuses.' })
          .exactOptional(),
      }),
    )
    .output(PollItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsUnreserve: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.meta({
          description: 'Common debug options.',
        }).exactOptional(),
        queue: z
          .string()
          .meta({ description: 'The name of a queue to unreserve items from.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingNameSchema: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
      }),
    )
    .output(SchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1IndexingNameSchema: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        debugOptions: DebugOptionsSchema.meta({
          description: 'Common debug options.',
        }).exactOptional(),
        schema: SchemaSchema.meta({
          description: 'The new schema for the source.',
        }).exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description:
              'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IndexingNameSchema: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameIndex: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.meta({
          description: 'Common debug options.',
        }).exactOptional(),
        indexItemOptions: IndexItemOptionsSchema.exactOptional(),
        item: ItemSchema.meta({
          description: 'The name of the item. Format: datasources/{source_id}/items/{item_id}',
        }).exactOptional(),
        mode: z
          .enum(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS'])
          .meta({ description: 'Required. The RequestMode for this request.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNamePush: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.meta({
          description: 'Common debug options.',
        }).exactOptional(),
        item: PushItemSchema.meta({ description: 'Item to push onto the queue.' }).exactOptional(),
      }),
    )
    .output(ItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameUpload: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.meta({
          description: 'Common debug options.',
        }).exactOptional(),
      }),
    )
    .output(UploadItemRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MediaResourceName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resourceName: z.string(),
      }),
    )
    .output(MediaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuerySearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contextAttributes: z
          .array(ContextAttributeSchema)
          .meta({
            description:
              'Context attributes for the request which will be used to adjust ranking of search results. The maximum number of elements is 10.',
          })
          .exactOptional(),
        dataSourceRestrictions: z
          .array(DataSourceRestrictionSchema)
          .meta({
            description:
              'The sources to use for querying. If not specified, all data sources from the current search application are used.',
          })
          .exactOptional(),
        facetOptions: z.array(FacetOptionsSchema).exactOptional(),
        pageSize: z
          .int32()
          .meta({
            description:
              'Maximum number of search results to return in one page. Valid values are between 1 and 100, inclusive. Default value is 10. Minimum value is 50 when results beyond 2000 are requested.',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'The raw query string. See supported search operators in the [Narrow your search with operators](https://support.google.com/cloudsearch/answer/6172299)',
          })
          .exactOptional(),
        queryInterpretationOptions: QueryInterpretationOptionsSchema.meta({
          description: 'Options to interpret the user query.',
        }).exactOptional(),
        requestOptions: RequestOptionsSchema.meta({
          description: 'Request options, such as the search application and user timezone.',
        }).exactOptional(),
        sortOptions: SortOptionsSchema.meta({
          description: 'The options for sorting the search results',
        }).exactOptional(),
        start: z.int32().meta({ description: 'Starting index of the results.' }).exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuerySources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        'requestOptions.debugOptions.enableDebugging': z.boolean().exactOptional(),
        'requestOptions.languageCode': z.string().exactOptional(),
        'requestOptions.searchApplicationId': z.string().exactOptional(),
        'requestOptions.timeZone': z.string().exactOptional(),
      }),
    )
    .output(ListQuerySourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuerySuggest: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dataSourceRestrictions: z
          .array(DataSourceRestrictionSchema)
          .meta({
            description:
              'The sources to use for suggestions. If not specified, the data sources are taken from the current search application. NOTE: Suggestions are only supported for the following sources: * Third-party data sources * PredefinedSource.PERSON * PredefinedSource.GOOGLE_DRIVE',
          })
          .exactOptional(),
        query: z
          .string()
          .meta({
            description:
              'Partial query for which autocomplete suggestions will be shown. For example, if the query is "sea", then the server might return "season", "search", "seagull" and so on.',
          })
          .exactOptional(),
        requestOptions: RequestOptionsSchema.meta({
          description: 'Request options, such as the search application and user timezone.',
        }).exactOptional(),
      }),
    )
    .output(SuggestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsCustomer: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CustomerSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsCustomer: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        auditLoggingSettings: AuditLoggingSettingsSchema.meta({
          description:
            'Audit Logging settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
        }).exactOptional(),
        vpcSettings: VPCSettingsSchema.meta({
          description:
            'VPC SC settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsDatasources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsDatasources: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        disableModifications: z
          .boolean()
          .meta({
            description:
              'If true, sets the datasource to read-only mode. In read-only mode, the Indexing API rejects any requests to index or delete items in this source. Enabling read-only mode does not stop the processing of previously accepted data.',
          })
          .exactOptional(),
        disableServing: z
          .boolean()
          .meta({ description: 'Disable serving any search or assist results.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. Display name of the datasource The maximum length is 300 characters.',
          })
          .exactOptional(),
        indexingServiceAccounts: z
          .array(z.string())
          .meta({ description: 'List of service accounts that have indexing access.' })
          .exactOptional(),
        itemsVisibility: z
          .array(GSuitePrincipalSchema)
          .meta({
            description:
              'This field restricts visibility to items at the datasource level. Items within the datasource are restricted to the union of users and groups included in this field. Note that, this does not ensure access to a specific item, as users need to have ACL permissions on the contained items. This ensures a high level access on the entire datasource, and that the individual items are not shared outside this visibility.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the datasource resource. Format: datasources/{source_id}. The name is ignored when creating a datasource.',
          })
          .exactOptional(),
        operationIds: z
          .array(z.string())
          .meta({
            description:
              'IDs of the Long Running Operations (LROs) currently running for this schema.',
          })
          .exactOptional(),
        returnThumbnailUrls: z
          .boolean()
          .meta({
            description:
              'Can a user request to get thumbnail URI for Items indexed in this data source.',
          })
          .exactOptional(),
        shortName: z
          .string()
          .meta({
            description:
              "A short name or alias for the source. This value will be used to match the 'source' operator. For example, if the short name is *<value>* then queries like *source:<value>* will only return results for this source. The value must be unique across all datasources. The value must only contain alphanumeric characters (a-zA-Z0-9). The value cannot start with 'google' and cannot be one of the following: mail, gmail, docs, drive, groups, sites, calendar, hangouts, gplus, keep, people, teams. Its maximum length is 32 characters.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsSearchapplications: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSearchApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsSearchapplications: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dataSourceRestrictions: z
          .array(DataSourceRestrictionSchema)
          .meta({
            description:
              'Retrictions applied to the configurations. The maximum number of elements is 10.',
          })
          .exactOptional(),
        defaultFacetOptions: z
          .array(FacetOptionsSchema)
          .meta({
            description:
              'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
          })
          .exactOptional(),
        defaultSortOptions: SortOptionsSchema.meta({
          description: 'The default options for sorting the search results',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Display name of the Search Application. The maximum length is 300 characters.',
          })
          .exactOptional(),
        enableAuditLog: z
          .boolean()
          .meta({
            description:
              'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the Search Application. Format: searchapplications/{application_id}.',
          })
          .exactOptional(),
        operationIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
            readOnly: true,
          })
          .exactOptional(),
        queryInterpretationConfig: QueryInterpretationConfigSchema.meta({
          description: 'The default options for query interpretation',
        }).exactOptional(),
        returnResultThumbnailUrls: z
          .boolean()
          .meta({
            description:
              'With each result we should return the URI for its thumbnail (when applicable)',
          })
          .exactOptional(),
        scoringConfig: ScoringConfigSchema.meta({
          description: 'Configuration for ranking results.',
        }).exactOptional(),
        sourceConfig: z
          .array(SourceConfigSchema)
          .meta({
            description: 'Configuration for a sources specified in data_source_restrictions.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
      }),
    )
    .output(SearchApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SettingsName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        dataSourceRestrictions: z
          .array(DataSourceRestrictionSchema)
          .meta({
            description:
              'Retrictions applied to the configurations. The maximum number of elements is 10.',
          })
          .exactOptional(),
        defaultFacetOptions: z
          .array(FacetOptionsSchema)
          .meta({
            description:
              'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
          })
          .exactOptional(),
        defaultSortOptions: SortOptionsSchema.meta({
          description: 'The default options for sorting the search results',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Display name of the Search Application. The maximum length is 300 characters.',
          })
          .exactOptional(),
        enableAuditLog: z
          .boolean()
          .meta({
            description:
              'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
          })
          .exactOptional(),
        operationIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
            readOnly: true,
          })
          .exactOptional(),
        queryInterpretationConfig: QueryInterpretationConfigSchema.meta({
          description: 'The default options for query interpretation',
        }).exactOptional(),
        returnResultThumbnailUrls: z
          .boolean()
          .meta({
            description:
              'With each result we should return the URI for its thumbnail (when applicable)',
          })
          .exactOptional(),
        scoringConfig: ScoringConfigSchema.meta({
          description: 'Configuration for ranking results.',
        }).exactOptional(),
        sourceConfig: z
          .array(SourceConfigSchema)
          .meta({
            description: 'Configuration for a sources specified in data_source_restrictions.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SettingsName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        'debugOptions.enableDebugging': z.boolean().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        dataSourceRestrictions: z
          .array(DataSourceRestrictionSchema)
          .meta({
            description:
              'Retrictions applied to the configurations. The maximum number of elements is 10.',
          })
          .exactOptional(),
        defaultFacetOptions: z
          .array(FacetOptionsSchema)
          .meta({
            description:
              'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
          })
          .exactOptional(),
        defaultSortOptions: SortOptionsSchema.meta({
          description: 'The default options for sorting the search results',
        }).exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Display name of the Search Application. The maximum length is 300 characters.',
          })
          .exactOptional(),
        enableAuditLog: z
          .boolean()
          .meta({
            description:
              'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
          })
          .exactOptional(),
        operationIds: z
          .array(z.string())
          .meta({
            description:
              'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
            readOnly: true,
          })
          .exactOptional(),
        queryInterpretationConfig: QueryInterpretationConfigSchema.meta({
          description: 'The default options for query interpretation',
        }).exactOptional(),
        returnResultThumbnailUrls: z
          .boolean()
          .meta({
            description:
              'With each result we should return the URI for its thumbnail (when applicable)',
          })
          .exactOptional(),
        scoringConfig: ScoringConfigSchema.meta({
          description: 'Configuration for ranking results.',
        }).exactOptional(),
        sourceConfig: z
          .array(SourceConfigSchema)
          .meta({
            description: 'Configuration for a sources specified in data_source_restrictions.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsNameReset: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        debugOptions: DebugOptionsSchema.meta({
          description: 'Common debug options.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsIndex: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z.int().exactOptional(),
        'fromDate.month': z.int().exactOptional(),
        'fromDate.year': z.int().exactOptional(),
        'toDate.day': z.int().exactOptional(),
        'toDate.month': z.int().exactOptional(),
        'toDate.year': z.int().exactOptional(),
      }),
    )
    .output(GetCustomerIndexStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsIndexName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        'fromDate.day': z.int().exactOptional(),
        'fromDate.month': z.int().exactOptional(),
        'fromDate.year': z.int().exactOptional(),
        'toDate.day': z.int().exactOptional(),
        'toDate.month': z.int().exactOptional(),
        'toDate.year': z.int().exactOptional(),
      }),
    )
    .output(GetDataSourceIndexStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsQuery: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z.int().exactOptional(),
        'fromDate.month': z.int().exactOptional(),
        'fromDate.year': z.int().exactOptional(),
        'toDate.day': z.int().exactOptional(),
        'toDate.month': z.int().exactOptional(),
        'toDate.year': z.int().exactOptional(),
      }),
    )
    .output(GetCustomerQueryStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsQueryName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        'fromDate.day': z.int().exactOptional(),
        'fromDate.month': z.int().exactOptional(),
        'fromDate.year': z.int().exactOptional(),
        'toDate.day': z.int().exactOptional(),
        'toDate.month': z.int().exactOptional(),
        'toDate.year': z.int().exactOptional(),
      }),
    )
    .output(GetSearchApplicationQueryStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSearchapplication: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'endDate.day': z.int().exactOptional(),
        'endDate.month': z.int().exactOptional(),
        'endDate.year': z.int().exactOptional(),
        'startDate.day': z.int().exactOptional(),
        'startDate.month': z.int().exactOptional(),
        'startDate.year': z.int().exactOptional(),
      }),
    )
    .output(GetCustomerSearchApplicationStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSession: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z.int().exactOptional(),
        'fromDate.month': z.int().exactOptional(),
        'fromDate.year': z.int().exactOptional(),
        'toDate.day': z.int().exactOptional(),
        'toDate.month': z.int().exactOptional(),
        'toDate.year': z.int().exactOptional(),
      }),
    )
    .output(GetCustomerSessionStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSessionName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        'fromDate.day': z.int().exactOptional(),
        'fromDate.month': z.int().exactOptional(),
        'fromDate.year': z.int().exactOptional(),
        'toDate.day': z.int().exactOptional(),
        'toDate.month': z.int().exactOptional(),
        'toDate.year': z.int().exactOptional(),
      }),
    )
    .output(GetSearchApplicationSessionStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsUser: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z.int().exactOptional(),
        'fromDate.month': z.int().exactOptional(),
        'fromDate.year': z.int().exactOptional(),
        'toDate.day': z.int().exactOptional(),
        'toDate.month': z.int().exactOptional(),
        'toDate.year': z.int().exactOptional(),
      }),
    )
    .output(GetCustomerUserStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsUserName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        'fromDate.day': z.int().exactOptional(),
        'fromDate.month': z.int().exactOptional(),
        'fromDate.year': z.int().exactOptional(),
        'toDate.day': z.int().exactOptional(),
        'toDate.month': z.int().exactOptional(),
        'toDate.year': z.int().exactOptional(),
      }),
    )
    .output(GetSearchApplicationUserStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLro: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
