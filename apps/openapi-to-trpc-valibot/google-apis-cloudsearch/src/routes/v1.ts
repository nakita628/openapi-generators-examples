import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        debugOptions: v.optional(
          v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The next_page_token value returned from a previous request, if any.'),
          ),
        ),
        viewUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specify the full view URL to find the corresponding item. The maximum length is 2048 characters.',
            ),
          ),
        ),
      }),
    )
    .output(SearchItemsByViewUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebugNameCheckAccess: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
        groupResourceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
            ),
          ),
        ),
        gsuitePrincipal: v.optional(
          v.pipe(
            GSuitePrincipalSchema,
            v.description('This principal is a Google Workspace user, group or domain.'),
          ),
        ),
        userResourceName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
            ),
          ),
        ),
      }),
    )
    .output(CheckAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebugParentItemsForunmappedidentity: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
        groupResourceName: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        userResourceName: v.optional(v.string()),
      }),
    )
    .output(ListItemNamesForUnmappedIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebugParentUnmappedids: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        resolutionStatusCode: v.optional(
          v.picklist([
            'CODE_UNSPECIFIED',
            'NOT_FOUND',
            'IDENTITY_SOURCE_NOT_FOUND',
            'IDENTITY_SOURCE_MISCONFIGURED',
            'TOO_MANY_MAPPINGS_FOUND',
            'INTERNAL_ERROR',
          ]),
        ),
      }),
    )
    .output(ListUnmappedIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        connectorName: v.optional(v.string()),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
      }),
    )
    .output(ItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IndexingName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        connectorName: v.optional(v.string()),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
        mode: v.optional(v.picklist(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS'])),
        version: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingNameItems: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        brief: v.optional(v.boolean()),
        connectorName: v.optional(v.string()),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsDeleteQueueItems: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        connectorName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            ),
          ),
        ),
        debugOptions: v.optional(
          v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
        ),
        queue: v.optional(
          v.pipe(v.string(), v.description('The name of a queue to delete items from.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsPoll: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        connectorName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            ),
          ),
        ),
        debugOptions: v.optional(
          v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximum number of items to return. The maximum value is 100 and the default value is 20.',
            ),
          ),
        ),
        queue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Queue name to fetch items from. If unspecified, PollItems will fetch from 'default' queue. The maximum length is 100 characters.",
            ),
          ),
        ),
        statusCodes: v.optional(
          v.pipe(
            v.array(v.picklist(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED'])),
            v.description('Limit the items polled to the ones with these statuses.'),
          ),
        ),
      }),
    )
    .output(PollItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsUnreserve: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        connectorName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            ),
          ),
        ),
        debugOptions: v.optional(
          v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
        ),
        queue: v.optional(
          v.pipe(v.string(), v.description('The name of a queue to unreserve items from.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingNameSchema: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
      }),
    )
    .output(SchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1IndexingNameSchema: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        debugOptions: v.optional(
          v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
        ),
        schema: v.optional(v.pipe(SchemaSchema, v.description('The new schema for the source.'))),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IndexingNameSchema: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameIndex: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        connectorName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            ),
          ),
        ),
        debugOptions: v.optional(
          v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
        ),
        indexItemOptions: v.optional(IndexItemOptionsSchema),
        item: v.optional(
          v.pipe(
            ItemSchema,
            v.description('The name of the item. Format: datasources/{source_id}/items/{item_id}'),
          ),
        ),
        mode: v.optional(
          v.pipe(
            v.picklist(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS']),
            v.description('Required. The RequestMode for this request.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNamePush: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        connectorName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            ),
          ),
        ),
        debugOptions: v.optional(
          v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
        ),
        item: v.optional(v.pipe(PushItemSchema, v.description('Item to push onto the queue.'))),
      }),
    )
    .output(ItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameUpload: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        connectorName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            ),
          ),
        ),
        debugOptions: v.optional(
          v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
        ),
      }),
    )
    .output(UploadItemRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MediaResourceName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resourceName: v.string(),
      }),
    )
    .output(MediaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuerySearch: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          contextAttributes: v.pipe(
            v.array(ContextAttributeSchema),
            v.description(
              'Context attributes for the request which will be used to adjust ranking of search results. The maximum number of elements is 10.',
            ),
          ),
          dataSourceRestrictions: v.pipe(
            v.array(DataSourceRestrictionSchema),
            v.description(
              'The sources to use for querying. If not specified, all data sources from the current search application are used.',
            ),
          ),
          facetOptions: v.array(FacetOptionsSchema),
          pageSize: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximum number of search results to return in one page. Valid values are between 1 and 100, inclusive. Default value is 10. Minimum value is 50 when results beyond 2000 are requested.',
            ),
          ),
          query: v.pipe(
            v.string(),
            v.description(
              'The raw query string. See supported search operators in the [Narrow your search with operators](https://support.google.com/cloudsearch/answer/6172299)',
            ),
          ),
          queryInterpretationOptions: v.pipe(
            QueryInterpretationOptionsSchema,
            v.description('Options to interpret the user query.'),
          ),
          requestOptions: v.pipe(
            RequestOptionsSchema,
            v.description('Request options, such as the search application and user timezone.'),
          ),
          sortOptions: v.pipe(
            SortOptionsSchema,
            v.description('The options for sorting the search results'),
          ),
          start: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Starting index of the results.'),
          ),
        }),
      ),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuerySources: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageToken: v.string(),
          'requestOptions.debugOptions.enableDebugging': v.boolean(),
          'requestOptions.languageCode': v.string(),
          'requestOptions.searchApplicationId': v.string(),
          'requestOptions.timeZone': v.string(),
        }),
      ),
    )
    .output(ListQuerySourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuerySuggest: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          dataSourceRestrictions: v.pipe(
            v.array(DataSourceRestrictionSchema),
            v.description(
              'The sources to use for suggestions. If not specified, the data sources are taken from the current search application. NOTE: Suggestions are only supported for the following sources: * Third-party data sources * PredefinedSource.PERSON * PredefinedSource.GOOGLE_DRIVE',
            ),
          ),
          query: v.pipe(
            v.string(),
            v.description(
              'Partial query for which autocomplete suggestions will be shown. For example, if the query is "sea", then the server might return "season", "search", "seagull" and so on.',
            ),
          ),
          requestOptions: v.pipe(
            RequestOptionsSchema,
            v.description('Request options, such as the search application and user timezone.'),
          ),
        }),
      ),
    )
    .output(SuggestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsCustomer: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    )
    .output(CustomerSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsCustomer: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          updateMask: v.string(),
          auditLoggingSettings: v.pipe(
            AuditLoggingSettingsSchema,
            v.description(
              'Audit Logging settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
            ),
          ),
          vpcSettings: v.pipe(
            VPCSettingsSchema,
            v.description(
              'VPC SC settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
            ),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsDatasources: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.boolean(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsDatasources: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          disableModifications: v.pipe(
            v.boolean(),
            v.description(
              'If true, sets the datasource to read-only mode. In read-only mode, the Indexing API rejects any requests to index or delete items in this source. Enabling read-only mode does not stop the processing of previously accepted data.',
            ),
          ),
          disableServing: v.pipe(
            v.boolean(),
            v.description('Disable serving any search or assist results.'),
          ),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Required. Display name of the datasource The maximum length is 300 characters.',
            ),
          ),
          indexingServiceAccounts: v.pipe(
            v.array(v.string()),
            v.description('List of service accounts that have indexing access.'),
          ),
          itemsVisibility: v.pipe(
            v.array(GSuitePrincipalSchema),
            v.description(
              'This field restricts visibility to items at the datasource level. Items within the datasource are restricted to the union of users and groups included in this field. Note that, this does not ensure access to a specific item, as users need to have ACL permissions on the contained items. This ensures a high level access on the entire datasource, and that the individual items are not shared outside this visibility.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'The name of the datasource resource. Format: datasources/{source_id}. The name is ignored when creating a datasource.',
            ),
          ),
          operationIds: v.pipe(
            v.array(v.string()),
            v.description(
              'IDs of the Long Running Operations (LROs) currently running for this schema.',
            ),
          ),
          returnThumbnailUrls: v.pipe(
            v.boolean(),
            v.description(
              'Can a user request to get thumbnail URI for Items indexed in this data source.',
            ),
          ),
          shortName: v.pipe(
            v.string(),
            v.description(
              "A short name or alias for the source. This value will be used to match the 'source' operator. For example, if the short name is *<value>* then queries like *source:<value>* will only return results for this source. The value must be unique across all datasources. The value must only contain alphanumeric characters (a-zA-Z0-9). The value cannot start with 'google' and cannot be one of the following: mail, gmail, docs, drive, groups, sites, calendar, hangouts, gplus, keep, people, teams. Its maximum length is 32 characters.",
            ),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsSearchapplications: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.boolean(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListSearchApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsSearchapplications: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          dataSourceRestrictions: v.pipe(
            v.array(DataSourceRestrictionSchema),
            v.description(
              'Retrictions applied to the configurations. The maximum number of elements is 10.',
            ),
          ),
          defaultFacetOptions: v.pipe(
            v.array(FacetOptionsSchema),
            v.description(
              'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
            ),
          ),
          defaultSortOptions: v.pipe(
            SortOptionsSchema,
            v.description('The default options for sorting the search results'),
          ),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Display name of the Search Application. The maximum length is 300 characters.',
            ),
          ),
          enableAuditLog: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'The name of the Search Application. Format: searchapplications/{application_id}.',
            ),
          ),
          operationIds: v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
            ),
            v.metadata({ readOnly: true }),
          ),
          queryInterpretationConfig: v.pipe(
            QueryInterpretationConfigSchema,
            v.description('The default options for query interpretation'),
          ),
          returnResultThumbnailUrls: v.pipe(
            v.boolean(),
            v.description(
              'With each result we should return the URI for its thumbnail (when applicable)',
            ),
          ),
          scoringConfig: v.pipe(
            ScoringConfigSchema,
            v.description('Configuration for ranking results.'),
          ),
          sourceConfig: v.pipe(
            v.array(SourceConfigSchema),
            v.description('Configuration for a sources specified in data_source_restrictions.'),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
      }),
    )
    .output(SearchApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SettingsName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        dataSourceRestrictions: v.optional(
          v.pipe(
            v.array(DataSourceRestrictionSchema),
            v.description(
              'Retrictions applied to the configurations. The maximum number of elements is 10.',
            ),
          ),
        ),
        defaultFacetOptions: v.optional(
          v.pipe(
            v.array(FacetOptionsSchema),
            v.description(
              'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
            ),
          ),
        ),
        defaultSortOptions: v.optional(
          v.pipe(
            SortOptionsSchema,
            v.description('The default options for sorting the search results'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Display name of the Search Application. The maximum length is 300 characters.',
            ),
          ),
        ),
        enableAuditLog: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
            ),
          ),
        ),
        operationIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        queryInterpretationConfig: v.optional(
          v.pipe(
            QueryInterpretationConfigSchema,
            v.description('The default options for query interpretation'),
          ),
        ),
        returnResultThumbnailUrls: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'With each result we should return the URI for its thumbnail (when applicable)',
            ),
          ),
        ),
        scoringConfig: v.optional(
          v.pipe(ScoringConfigSchema, v.description('Configuration for ranking results.')),
        ),
        sourceConfig: v.optional(
          v.pipe(
            v.array(SourceConfigSchema),
            v.description('Configuration for a sources specified in data_source_restrictions.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SettingsName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        'debugOptions.enableDebugging': v.optional(v.boolean()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        dataSourceRestrictions: v.optional(
          v.pipe(
            v.array(DataSourceRestrictionSchema),
            v.description(
              'Retrictions applied to the configurations. The maximum number of elements is 10.',
            ),
          ),
        ),
        defaultFacetOptions: v.optional(
          v.pipe(
            v.array(FacetOptionsSchema),
            v.description(
              'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
            ),
          ),
        ),
        defaultSortOptions: v.optional(
          v.pipe(
            SortOptionsSchema,
            v.description('The default options for sorting the search results'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Display name of the Search Application. The maximum length is 300 characters.',
            ),
          ),
        ),
        enableAuditLog: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
            ),
          ),
        ),
        operationIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        queryInterpretationConfig: v.optional(
          v.pipe(
            QueryInterpretationConfigSchema,
            v.description('The default options for query interpretation'),
          ),
        ),
        returnResultThumbnailUrls: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'With each result we should return the URI for its thumbnail (when applicable)',
            ),
          ),
        ),
        scoringConfig: v.optional(
          v.pipe(ScoringConfigSchema, v.description('Configuration for ranking results.')),
        ),
        sourceConfig: v.optional(
          v.pipe(
            v.array(SourceConfigSchema),
            v.description('Configuration for a sources specified in data_source_restrictions.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsNameReset: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        debugOptions: v.optional(
          v.pipe(DebugOptionsSchema, v.description('Common debug options.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsIndex: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(v.number(), v.integer()),
          'fromDate.month': v.pipe(v.number(), v.integer()),
          'fromDate.year': v.pipe(v.number(), v.integer()),
          'toDate.day': v.pipe(v.number(), v.integer()),
          'toDate.month': v.pipe(v.number(), v.integer()),
          'toDate.year': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GetCustomerIndexStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsIndexName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        'fromDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'fromDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'fromDate.year': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.year': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GetDataSourceIndexStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsQuery: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(v.number(), v.integer()),
          'fromDate.month': v.pipe(v.number(), v.integer()),
          'fromDate.year': v.pipe(v.number(), v.integer()),
          'toDate.day': v.pipe(v.number(), v.integer()),
          'toDate.month': v.pipe(v.number(), v.integer()),
          'toDate.year': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GetCustomerQueryStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsQueryName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        'fromDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'fromDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'fromDate.year': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.year': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GetSearchApplicationQueryStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSearchapplication: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'endDate.day': v.pipe(v.number(), v.integer()),
          'endDate.month': v.pipe(v.number(), v.integer()),
          'endDate.year': v.pipe(v.number(), v.integer()),
          'startDate.day': v.pipe(v.number(), v.integer()),
          'startDate.month': v.pipe(v.number(), v.integer()),
          'startDate.year': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GetCustomerSearchApplicationStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSession: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(v.number(), v.integer()),
          'fromDate.month': v.pipe(v.number(), v.integer()),
          'fromDate.year': v.pipe(v.number(), v.integer()),
          'toDate.day': v.pipe(v.number(), v.integer()),
          'toDate.month': v.pipe(v.number(), v.integer()),
          'toDate.year': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GetCustomerSessionStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSessionName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        'fromDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'fromDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'fromDate.year': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.year': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GetSearchApplicationSessionStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsUser: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(v.number(), v.integer()),
          'fromDate.month': v.pipe(v.number(), v.integer()),
          'fromDate.year': v.pipe(v.number(), v.integer()),
          'toDate.day': v.pipe(v.number(), v.integer()),
          'toDate.month': v.pipe(v.number(), v.integer()),
          'toDate.year': v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(GetCustomerUserStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsUserName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        'fromDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'fromDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'fromDate.year': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.day': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.month': v.optional(v.pipe(v.number(), v.integer())),
        'toDate.year': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GetSearchApplicationUserStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLro: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
