import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          debugOptions: Schema.optionalKey(
            DebugOptionsSchema.annotate({ description: 'Common debug options.' }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The next_page_token value returned from a previous request, if any.',
            }),
          ),
          viewUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specify the full view URL to find the corresponding item. The maximum length is 2048 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchItemsByViewUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebugNameCheckAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
          groupResourceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
            }),
          ),
          gsuitePrincipal: Schema.optionalKey(
            GSuitePrincipalSchema.annotate({
              description: 'This principal is a Google Workspace user, group or domain.',
            }),
          ),
          userResourceName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckAccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebugParentItemsForunmappedidentity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
          groupResourceName: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          userResourceName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListItemNamesForUnmappedIdentityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebugParentUnmappedids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          resolutionStatusCode: Schema.optionalKey(
            Schema.Literals([
              'CODE_UNSPECIFIED',
              'NOT_FOUND',
              'IDENTITY_SOURCE_NOT_FOUND',
              'IDENTITY_SOURCE_MISCONFIGURED',
              'TOO_MANY_MAPPINGS_FOUND',
              'INTERNAL_ERROR',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUnmappedIdentitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          connectorName: Schema.optionalKey(Schema.String),
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IndexingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          connectorName: Schema.optionalKey(Schema.String),
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
          mode: Schema.optionalKey(Schema.Literals(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS'])),
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingNameItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          brief: Schema.optionalKey(Schema.Boolean),
          connectorName: Schema.optionalKey(Schema.String),
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsDeleteQueueItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          connectorName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            }),
          ),
          debugOptions: Schema.optionalKey(
            DebugOptionsSchema.annotate({ description: 'Common debug options.' }),
          ),
          queue: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of a queue to delete items from.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsPoll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          connectorName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            }),
          ),
          debugOptions: Schema.optionalKey(
            DebugOptionsSchema.annotate({ description: 'Common debug options.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Maximum number of items to return. The maximum value is 100 and the default value is 20.',
            }),
          ),
          queue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Queue name to fetch items from. If unspecified, PollItems will fetch from 'default' queue. The maximum length is 100 characters.",
            }),
          ),
          statusCodes: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['CODE_UNSPECIFIED', 'ERROR', 'MODIFIED', 'NEW_ITEM', 'ACCEPTED']),
            ).annotate({ description: 'Limit the items polled to the ones with these statuses.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PollItemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsUnreserve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          connectorName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            }),
          ),
          debugOptions: Schema.optionalKey(
            DebugOptionsSchema.annotate({ description: 'Common debug options.' }),
          ),
          queue: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of a queue to unreserve items from.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingNameSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1IndexingNameSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          debugOptions: Schema.optionalKey(
            DebugOptionsSchema.annotate({ description: 'Common debug options.' }),
          ),
          schema: Schema.optionalKey(
            SchemaSchema.annotate({ description: 'The new schema for the source.' }),
          ),
          validateOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IndexingNameSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          connectorName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            }),
          ),
          debugOptions: Schema.optionalKey(
            DebugOptionsSchema.annotate({ description: 'Common debug options.' }),
          ),
          indexItemOptions: Schema.optionalKey(IndexItemOptionsSchema),
          item: Schema.optionalKey(
            ItemSchema.annotate({
              description: 'The name of the item. Format: datasources/{source_id}/items/{item_id}',
            }),
          ),
          mode: Schema.optionalKey(
            Schema.Literals(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS']).annotate({
              description: 'Required. The RequestMode for this request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNamePush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          connectorName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            }),
          ),
          debugOptions: Schema.optionalKey(
            DebugOptionsSchema.annotate({ description: 'Common debug options.' }),
          ),
          item: Schema.optionalKey(
            PushItemSchema.annotate({ description: 'Item to push onto the queue.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          connectorName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
            }),
          ),
          debugOptions: Schema.optionalKey(
            DebugOptionsSchema.annotate({ description: 'Common debug options.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadItemRefSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MediaResourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          resourceName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuerySearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          contextAttributes: Schema.optionalKey(
            Schema.Array(ContextAttributeSchema).annotate({
              description:
                'Context attributes for the request which will be used to adjust ranking of search results. The maximum number of elements is 10.',
            }),
          ),
          dataSourceRestrictions: Schema.optionalKey(
            Schema.Array(DataSourceRestrictionSchema).annotate({
              description:
                'The sources to use for querying. If not specified, all data sources from the current search application are used.',
            }),
          ),
          facetOptions: Schema.optionalKey(Schema.Array(FacetOptionsSchema)),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Maximum number of search results to return in one page. Valid values are between 1 and 100, inclusive. Default value is 10. Minimum value is 50 when results beyond 2000 are requested.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The raw query string. See supported search operators in the [Narrow your search with operators](https://support.google.com/cloudsearch/answer/6172299)',
            }),
          ),
          queryInterpretationOptions: Schema.optionalKey(
            QueryInterpretationOptionsSchema.annotate({
              description: 'Options to interpret the user query.',
            }),
          ),
          requestOptions: Schema.optionalKey(
            RequestOptionsSchema.annotate({
              description: 'Request options, such as the search application and user timezone.',
            }),
          ),
          sortOptions: Schema.optionalKey(
            SortOptionsSchema.annotate({
              description: 'The options for sorting the search results',
            }),
          ),
          start: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Starting index of the results.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuerySources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageToken: Schema.optionalKey(Schema.String),
          'requestOptions.debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
          'requestOptions.languageCode': Schema.optionalKey(Schema.String),
          'requestOptions.searchApplicationId': Schema.optionalKey(Schema.String),
          'requestOptions.timeZone': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListQuerySourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuerySuggest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          dataSourceRestrictions: Schema.optionalKey(
            Schema.Array(DataSourceRestrictionSchema).annotate({
              description:
                'The sources to use for suggestions. If not specified, the data sources are taken from the current search application. NOTE: Suggestions are only supported for the following sources: * Third-party data sources * PredefinedSource.PERSON * PredefinedSource.GOOGLE_DRIVE',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Partial query for which autocomplete suggestions will be shown. For example, if the query is "sea", then the server might return "season", "search", "seagull" and so on.',
            }),
          ),
          requestOptions: Schema.optionalKey(
            RequestOptionsSchema.annotate({
              description: 'Request options, such as the search application and user timezone.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuggestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          updateMask: Schema.optionalKey(Schema.String),
          auditLoggingSettings: Schema.optionalKey(
            AuditLoggingSettingsSchema.annotate({
              description:
                'Audit Logging settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
            }),
          ),
          vpcSettings: Schema.optionalKey(
            VPCSettingsSchema.annotate({
              description:
                'VPC SC settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsDatasources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDataSourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsDatasources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          disableModifications: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, sets the datasource to read-only mode. In read-only mode, the Indexing API rejects any requests to index or delete items in this source. Enabling read-only mode does not stop the processing of previously accepted data.',
            }),
          ),
          disableServing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Disable serving any search or assist results.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Display name of the datasource The maximum length is 300 characters.',
            }),
          ),
          indexingServiceAccounts: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of service accounts that have indexing access.',
            }),
          ),
          itemsVisibility: Schema.optionalKey(
            Schema.Array(GSuitePrincipalSchema).annotate({
              description:
                'This field restricts visibility to items at the datasource level. Items within the datasource are restricted to the union of users and groups included in this field. Note that, this does not ensure access to a specific item, as users need to have ACL permissions on the contained items. This ensures a high level access on the entire datasource, and that the individual items are not shared outside this visibility.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the datasource resource. Format: datasources/{source_id}. The name is ignored when creating a datasource.',
            }),
          ),
          operationIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'IDs of the Long Running Operations (LROs) currently running for this schema.',
            }),
          ),
          returnThumbnailUrls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Can a user request to get thumbnail URI for Items indexed in this data source.',
            }),
          ),
          shortName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A short name or alias for the source. This value will be used to match the 'source' operator. For example, if the short name is *<value>* then queries like *source:<value>* will only return results for this source. The value must be unique across all datasources. The value must only contain alphanumeric characters (a-zA-Z0-9). The value cannot start with 'google' and cannot be one of the following: mail, gmail, docs, drive, groups, sites, calendar, hangouts, gplus, keep, people, teams. Its maximum length is 32 characters.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsSearchapplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSearchApplicationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsSearchapplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          dataSourceRestrictions: Schema.optionalKey(
            Schema.Array(DataSourceRestrictionSchema).annotate({
              description:
                'Retrictions applied to the configurations. The maximum number of elements is 10.',
            }),
          ),
          defaultFacetOptions: Schema.optionalKey(
            Schema.Array(FacetOptionsSchema).annotate({
              description:
                'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
            }),
          ),
          defaultSortOptions: Schema.optionalKey(
            SortOptionsSchema.annotate({
              description: 'The default options for sorting the search results',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Display name of the Search Application. The maximum length is 300 characters.',
            }),
          ),
          enableAuditLog: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the Search Application. Format: searchapplications/{application_id}.',
            }),
          ),
          operationIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
              readOnly: true,
            }),
          ),
          queryInterpretationConfig: Schema.optionalKey(
            QueryInterpretationConfigSchema.annotate({
              description: 'The default options for query interpretation',
            }),
          ),
          returnResultThumbnailUrls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'With each result we should return the URI for its thumbnail (when applicable)',
            }),
          ),
          scoringConfig: Schema.optionalKey(
            ScoringConfigSchema.annotate({ description: 'Configuration for ranking results.' }),
          ),
          sourceConfig: Schema.optionalKey(
            Schema.Array(SourceConfigSchema).annotate({
              description: 'Configuration for a sources specified in data_source_restrictions.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SettingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          dataSourceRestrictions: Schema.optionalKey(
            Schema.Array(DataSourceRestrictionSchema).annotate({
              description:
                'Retrictions applied to the configurations. The maximum number of elements is 10.',
            }),
          ),
          defaultFacetOptions: Schema.optionalKey(
            Schema.Array(FacetOptionsSchema).annotate({
              description:
                'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
            }),
          ),
          defaultSortOptions: Schema.optionalKey(
            SortOptionsSchema.annotate({
              description: 'The default options for sorting the search results',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Display name of the Search Application. The maximum length is 300 characters.',
            }),
          ),
          enableAuditLog: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
            }),
          ),
          operationIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
              readOnly: true,
            }),
          ),
          queryInterpretationConfig: Schema.optionalKey(
            QueryInterpretationConfigSchema.annotate({
              description: 'The default options for query interpretation',
            }),
          ),
          returnResultThumbnailUrls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'With each result we should return the URI for its thumbnail (when applicable)',
            }),
          ),
          scoringConfig: Schema.optionalKey(
            ScoringConfigSchema.annotate({ description: 'Configuration for ranking results.' }),
          ),
          sourceConfig: Schema.optionalKey(
            Schema.Array(SourceConfigSchema).annotate({
              description: 'Configuration for a sources specified in data_source_restrictions.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SettingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'debugOptions.enableDebugging': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          dataSourceRestrictions: Schema.optionalKey(
            Schema.Array(DataSourceRestrictionSchema).annotate({
              description:
                'Retrictions applied to the configurations. The maximum number of elements is 10.',
            }),
          ),
          defaultFacetOptions: Schema.optionalKey(
            Schema.Array(FacetOptionsSchema).annotate({
              description:
                'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
            }),
          ),
          defaultSortOptions: Schema.optionalKey(
            SortOptionsSchema.annotate({
              description: 'The default options for sorting the search results',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Display name of the Search Application. The maximum length is 300 characters.',
            }),
          ),
          enableAuditLog: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
            }),
          ),
          operationIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
              readOnly: true,
            }),
          ),
          queryInterpretationConfig: Schema.optionalKey(
            QueryInterpretationConfigSchema.annotate({
              description: 'The default options for query interpretation',
            }),
          ),
          returnResultThumbnailUrls: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'With each result we should return the URI for its thumbnail (when applicable)',
            }),
          ),
          scoringConfig: Schema.optionalKey(
            ScoringConfigSchema.annotate({ description: 'Configuration for ranking results.' }),
          ),
          sourceConfig: Schema.optionalKey(
            Schema.Array(SourceConfigSchema).annotate({
              description: 'Configuration for a sources specified in data_source_restrictions.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsNameReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          debugOptions: Schema.optionalKey(
            DebugOptionsSchema.annotate({ description: 'Common debug options.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          'fromDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomerIndexStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'fromDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDataSourceIndexStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          'fromDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomerQueryStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsQueryName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'fromDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSearchApplicationQueryStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSearchapplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          'endDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'endDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'endDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'startDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'startDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'startDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomerSearchApplicationStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          'fromDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomerSessionStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSessionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'fromDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSearchApplicationSessionStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          'fromDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomerUserStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsUserName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          'fromDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'fromDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.day': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.month': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'toDate.year': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSearchApplicationUserStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLro: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOperationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
