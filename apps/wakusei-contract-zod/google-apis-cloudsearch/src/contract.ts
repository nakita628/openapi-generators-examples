import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV1DebugNameItemsSearchByViewUrl: oc
    .route({
      method: 'POST',
      path: '/v1/debug/{name}/items:searchByViewUrl',
      tags: ['debug'],
      description:
        'Fetches the item whose viewUrl exactly matches that of the URL provided in the request. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debugOptions: DebugOptionsSchema.exactOptional(),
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
    .output(SearchItemsByViewUrlResponseSchema),
  postV1DebugNameCheckAccess: oc
    .route({
      method: 'POST',
      path: '/v1/debug/{name}:checkAccess',
      tags: ['debug'],
      description:
        "Checks whether an item is accessible by specified principal. Principal must be a user; groups and domain values aren't supported. **Note:** This API requires an admin account to execute.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
        groupResourceName: z
          .string()
          .meta({
            description:
              'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
          })
          .exactOptional(),
        gsuitePrincipal: GSuitePrincipalSchema.exactOptional(),
        userResourceName: z
          .string()
          .meta({
            description:
              'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
          })
          .exactOptional(),
      }),
    )
    .output(CheckAccessResponseSchema),
  getV1DebugParentItemsForunmappedidentity: oc
    .route({
      method: 'GET',
      path: '/v1/debug/{parent}/items:forunmappedidentity',
      tags: ['debug'],
      description:
        'Lists names of items associated with an unmapped identity. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
        groupResourceName: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        userResourceName: z.string().exactOptional(),
      }),
    )
    .output(ListItemNamesForUnmappedIdentityResponseSchema),
  getV1DebugParentUnmappedids: oc
    .route({
      method: 'GET',
      path: '/v1/debug/{parent}/unmappedids',
      tags: ['debug'],
      description:
        'Lists unmapped user identities for an identity source. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .output(ListUnmappedIdentitiesResponseSchema),
  getV1IndexingName: oc
    .route({
      method: 'GET',
      path: '/v1/indexing/{name}',
      tags: ['indexing'],
      description:
        'Gets Item resource by item name. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        connectorName: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
      }),
    )
    .output(ItemSchema),
  deleteV1IndexingName: oc
    .route({
      method: 'DELETE',
      path: '/v1/indexing/{name}',
      tags: ['indexing'],
      description:
        'Deletes Item resource for the specified resource name. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        connectorName: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
        mode: z.enum(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS']).exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1IndexingNameItems: oc
    .route({
      method: 'GET',
      path: '/v1/indexing/{name}/items',
      tags: ['indexing'],
      description:
        'Lists all or a subset of Item resources. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        brief: z.stringbool().exactOptional(),
        connectorName: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListItemsResponseSchema),
  postV1IndexingNameItemsDeleteQueueItems: oc
    .route({
      method: 'POST',
      path: '/v1/indexing/{name}/items:deleteQueueItems',
      tags: ['indexing'],
      description:
        'Deletes all items in a queue. This method is useful for deleting stale items. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.exactOptional(),
        queue: z
          .string()
          .meta({ description: 'The name of a queue to delete items from.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1IndexingNameItemsPoll: oc
    .route({
      method: 'POST',
      path: '/v1/indexing/{name}/items:poll',
      tags: ['indexing'],
      description:
        'Polls for unreserved items from the indexing queue and marks a set as reserved, starting with items that have the oldest timestamp from the highest priority ItemStatus. The priority order is as follows: ERROR MODIFIED NEW_ITEM ACCEPTED Reserving items ensures that polling from other threads cannot create overlapping sets. After handling the reserved items, the client should put items back into the unreserved state, either by calling index, or by calling push with the type REQUEUE. Items automatically become available (unreserved) after 4 hours even if no update or push method is called. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.exactOptional(),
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
    .output(PollItemsResponseSchema),
  postV1IndexingNameItemsUnreserve: oc
    .route({
      method: 'POST',
      path: '/v1/indexing/{name}/items:unreserve',
      tags: ['indexing'],
      description:
        'Unreserves all items from a queue, making them all eligible to be polled. This method is useful for resetting the indexing queue after a connector has been restarted. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.exactOptional(),
        queue: z
          .string()
          .meta({ description: 'The name of a queue to unreserve items from.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1IndexingNameSchema: oc
    .route({
      method: 'GET',
      path: '/v1/indexing/{name}/schema',
      tags: ['indexing'],
      description:
        'Gets the schema of a data source. **Note:** This API requires an admin or service account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
      }),
    )
    .output(SchemaSchema),
  putV1IndexingNameSchema: oc
    .route({
      method: 'PUT',
      path: '/v1/indexing/{name}/schema',
      tags: ['indexing'],
      description:
        'Updates the schema of a data source. This method does not perform incremental updates to the schema. Instead, this method updates the schema by overwriting the entire schema. **Note:** This API requires an admin or service account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debugOptions: DebugOptionsSchema.exactOptional(),
        schema: SchemaSchema.exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description:
              'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1IndexingNameSchema: oc
    .route({
      method: 'DELETE',
      path: '/v1/indexing/{name}/schema',
      tags: ['indexing'],
      description:
        'Deletes the schema of a data source. **Note:** This API requires an admin or service account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1IndexingNameIndex: oc
    .route({
      method: 'POST',
      path: '/v1/indexing/{name}:index',
      tags: ['indexing'],
      description:
        'Updates Item ACL, metadata, and content. It will insert the Item if it does not exist. This method does not support partial updates. Fields with no provided values are cleared out in the Cloud Search index. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.exactOptional(),
        indexItemOptions: IndexItemOptionsSchema.exactOptional(),
        item: ItemSchema.exactOptional(),
        mode: z
          .enum(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS'])
          .meta({ description: 'Required. The RequestMode for this request.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1IndexingNamePush: oc
    .route({
      method: 'POST',
      path: '/v1/indexing/{name}:push',
      tags: ['indexing'],
      description:
        'Pushes an item onto a queue for later polling and updating. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.exactOptional(),
        item: PushItemSchema.exactOptional(),
      }),
    )
    .output(ItemSchema),
  postV1IndexingNameUpload: oc
    .route({
      method: 'POST',
      path: '/v1/indexing/{name}:upload',
      tags: ['indexing'],
      description:
        "Creates an upload session for uploading item content. For items smaller than 100 KB, it's easier to embed the content inline within an index request. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        connectorName: z
          .string()
          .meta({
            description:
              'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
          })
          .exactOptional(),
        debugOptions: DebugOptionsSchema.exactOptional(),
      }),
    )
    .output(UploadItemRefSchema),
  postV1MediaResourceName: oc
    .route({
      method: 'POST',
      path: '/v1/media/{resourceName}',
      tags: ['media'],
      description:
        'Uploads media for indexing. The upload endpoint supports direct and resumable upload protocols and is intended for large items that can not be [inlined during index requests](https://developers.google.com/cloud-search/docs/reference/rest/v1/indexing.datasources.items#itemcontent). To index large content: 1. Call indexing.datasources.items.upload with the item name to begin an upload session and retrieve the UploadItemRef. 1. Call media.upload to upload the content, as a streaming request, using the same resource name from the UploadItemRef from step 1. 1. Call indexing.datasources.items.index to index the item. Populate the [ItemContent](/cloud-search/docs/reference/rest/v1/indexing.datasources.items#ItemContent) with the UploadItemRef from step 1. For additional information, see [Create a content connector using the REST API](https://developers.google.com/cloud-search/docs/guides/content-connector#rest). **Note:** This API requires a service account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resourceName: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(MediaSchema),
  postV1QuerySearch: oc
    .route({
      method: 'POST',
      path: '/v1/query/search',
      tags: ['query'],
      description:
        "The Cloud Search Query API provides the search method, which returns the most relevant results from a user query. The results can come from Google Workspace apps, such as Gmail or Google Drive, or they can come from data that you have indexed from a third party. **Note:** This API requires a standard end user account to execute. A service account can't perform Query API requests directly; to use a service account to perform queries, set up [Google Workspace domain-wide delegation of authority](https://developers.google.com/cloud-search/docs/guides/delegation/).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        queryInterpretationOptions: QueryInterpretationOptionsSchema.exactOptional(),
        requestOptions: RequestOptionsSchema.exactOptional(),
        sortOptions: SortOptionsSchema.exactOptional(),
        start: z.int32().meta({ description: 'Starting index of the results.' }).exactOptional(),
      }),
    )
    .output(SearchResponseSchema),
  getV1QuerySources: oc
    .route({
      method: 'GET',
      path: '/v1/query/sources',
      tags: ['query'],
      description:
        "Returns list of sources that user can use for Search and Suggest APIs. **Note:** This API requires a standard end user account to execute. A service account can't perform Query API requests directly; to use a service account to perform queries, set up [Google Workspace domain-wide delegation of authority](https://developers.google.com/cloud-search/docs/guides/delegation/).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        'requestOptions.debugOptions.enableDebugging': z.stringbool().exactOptional(),
        'requestOptions.languageCode': z.string().exactOptional(),
        'requestOptions.searchApplicationId': z.string().exactOptional(),
        'requestOptions.timeZone': z.string().exactOptional(),
      }),
    )
    .output(ListQuerySourcesResponseSchema),
  postV1QuerySuggest: oc
    .route({
      method: 'POST',
      path: '/v1/query/suggest',
      tags: ['query'],
      description:
        "Provides suggestions for autocompleting the query. **Note:** This API requires a standard end user account to execute. A service account can't perform Query API requests directly; to use a service account to perform queries, set up [Google Workspace domain-wide delegation of authority](https://developers.google.com/cloud-search/docs/guides/delegation/).",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        requestOptions: RequestOptionsSchema.exactOptional(),
      }),
    )
    .output(SuggestResponseSchema),
  getV1SettingsCustomer: oc
    .route({
      method: 'GET',
      path: '/v1/settings/customer',
      tags: ['settings'],
      description:
        'Get customer settings. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CustomerSettingsSchema),
  patchV1SettingsCustomer: oc
    .route({
      method: 'PATCH',
      path: '/v1/settings/customer',
      tags: ['settings'],
      description:
        'Update customer settings. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        auditLoggingSettings: AuditLoggingSettingsSchema.exactOptional(),
        vpcSettings: VPCSettingsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1SettingsDatasources: oc
    .route({
      method: 'GET',
      path: '/v1/settings/datasources',
      tags: ['settings'],
      description: 'Lists datasources. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListDataSourceResponseSchema),
  postV1SettingsDatasources: oc
    .route({
      method: 'POST',
      path: '/v1/settings/datasources',
      tags: ['settings'],
      description: 'Creates a datasource. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
    .output(OperationSchema),
  getV1SettingsSearchapplications: oc
    .route({
      method: 'GET',
      path: '/v1/settings/searchapplications',
      tags: ['settings'],
      description:
        'Lists all search applications. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListSearchApplicationsResponseSchema),
  postV1SettingsSearchapplications: oc
    .route({
      method: 'POST',
      path: '/v1/settings/searchapplications',
      tags: ['settings'],
      description:
        'Creates a search application. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        defaultSortOptions: SortOptionsSchema.exactOptional(),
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
        queryInterpretationConfig: QueryInterpretationConfigSchema.exactOptional(),
        returnResultThumbnailUrls: z
          .boolean()
          .meta({
            description:
              'With each result we should return the URI for its thumbnail (when applicable)',
          })
          .exactOptional(),
        scoringConfig: ScoringConfigSchema.exactOptional(),
        sourceConfig: z
          .array(SourceConfigSchema)
          .meta({
            description: 'Configuration for a sources specified in data_source_restrictions.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1SettingsName: oc
    .route({
      method: 'GET',
      path: '/v1/settings/{name}',
      tags: ['settings'],
      description:
        'Gets the specified search application. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
      }),
    )
    .output(SearchApplicationSchema),
  putV1SettingsName: oc
    .route({
      method: 'PUT',
      path: '/v1/settings/{name}',
      tags: ['settings'],
      description:
        'Updates a search application. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        defaultSortOptions: SortOptionsSchema.exactOptional(),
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
        queryInterpretationConfig: QueryInterpretationConfigSchema.exactOptional(),
        returnResultThumbnailUrls: z
          .boolean()
          .meta({
            description:
              'With each result we should return the URI for its thumbnail (when applicable)',
          })
          .exactOptional(),
        scoringConfig: ScoringConfigSchema.exactOptional(),
        sourceConfig: z
          .array(SourceConfigSchema)
          .meta({
            description: 'Configuration for a sources specified in data_source_restrictions.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1SettingsName: oc
    .route({
      method: 'DELETE',
      path: '/v1/settings/{name}',
      tags: ['settings'],
      description:
        'Deletes a search application. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'debugOptions.enableDebugging': z.stringbool().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1SettingsName: oc
    .route({
      method: 'PATCH',
      path: '/v1/settings/{name}',
      tags: ['settings'],
      description:
        'Updates a search application. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        defaultSortOptions: SortOptionsSchema.exactOptional(),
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
        queryInterpretationConfig: QueryInterpretationConfigSchema.exactOptional(),
        returnResultThumbnailUrls: z
          .boolean()
          .meta({
            description:
              'With each result we should return the URI for its thumbnail (when applicable)',
          })
          .exactOptional(),
        scoringConfig: ScoringConfigSchema.exactOptional(),
        sourceConfig: z
          .array(SourceConfigSchema)
          .meta({
            description: 'Configuration for a sources specified in data_source_restrictions.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1SettingsNameReset: oc
    .route({
      method: 'POST',
      path: '/v1/settings/{name}:reset',
      tags: ['settings'],
      description:
        'Resets a search application to default settings. This will return an empty response. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        debugOptions: DebugOptionsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1StatsIndex: oc
    .route({
      method: 'GET',
      path: '/v1/stats/index',
      tags: ['stats'],
      description:
        "Gets indexed item statistics aggreggated across all data sources. This API only returns statistics for previous dates; it doesn't return statistics for the current day. **Note:** This API requires a standard end user account to execute.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetCustomerIndexStatsResponseSchema),
  getV1StatsIndexName: oc
    .route({
      method: 'GET',
      path: '/v1/stats/index/{name}',
      tags: ['stats'],
      description:
        'Gets indexed item statistics for a single data source. **Note:** This API requires a standard end user account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetDataSourceIndexStatsResponseSchema),
  getV1StatsQuery: oc
    .route({
      method: 'GET',
      path: '/v1/stats/query',
      tags: ['stats'],
      description:
        'Get the query statistics for customer. **Note:** This API requires a standard end user account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetCustomerQueryStatsResponseSchema),
  getV1StatsQueryName: oc
    .route({
      method: 'GET',
      path: '/v1/stats/query/{name}',
      tags: ['stats'],
      description:
        'Get the query statistics for search application. **Note:** This API requires a standard end user account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetSearchApplicationQueryStatsResponseSchema),
  getV1StatsSearchapplication: oc
    .route({
      method: 'GET',
      path: '/v1/stats/searchapplication',
      tags: ['stats'],
      description:
        'Get search application stats for customer. **Note:** This API requires a standard end user account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'endDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'endDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'endDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'startDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'startDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'startDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetCustomerSearchApplicationStatsResponseSchema),
  getV1StatsSession: oc
    .route({
      method: 'GET',
      path: '/v1/stats/session',
      tags: ['stats'],
      description:
        'Get the # of search sessions, % of successful sessions with a click query statistics for customer. **Note:** This API requires a standard end user account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetCustomerSessionStatsResponseSchema),
  getV1StatsSessionName: oc
    .route({
      method: 'GET',
      path: '/v1/stats/session/{name}',
      tags: ['stats'],
      description:
        'Get the # of search sessions, % of successful sessions with a click query statistics for search application. **Note:** This API requires a standard end user account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetSearchApplicationSessionStatsResponseSchema),
  getV1StatsUser: oc
    .route({
      method: 'GET',
      path: '/v1/stats/user',
      tags: ['stats'],
      description:
        'Get the users statistics for customer. **Note:** This API requires a standard end user account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetCustomerUserStatsResponseSchema),
  getV1StatsUserName: oc
    .route({
      method: 'GET',
      path: '/v1/stats/user/{name}',
      tags: ['stats'],
      description:
        'Get the users statistics for search application. **Note:** This API requires a standard end user account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'fromDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'fromDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.day': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.month': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'toDate.year': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GetSearchApplicationUserStatsResponseSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['operations'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1NameLro: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/lro',
      tags: ['operations'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema),
  postV1InitializeCustomer: oc
    .route({
      method: 'POST',
      path: '/v1:initializeCustomer',
      tags: ['v1'],
      description:
        'Enables `third party` support in Google Cloud Search. **Note:** This API requires an admin account to execute.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
}
