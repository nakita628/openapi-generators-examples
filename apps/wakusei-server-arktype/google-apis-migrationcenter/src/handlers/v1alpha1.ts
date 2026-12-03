import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AggregateAssetsValuesResponseSchema,
  AggregationSchema,
  AssetFrameSchema,
  AssetListSchema,
  BatchUpdateAssetsResponseSchema,
  EmptySchema,
  ExecutionReportSchema,
  GCSPayloadInfoSchema,
  InlinePayloadInfoSchema,
  ListAssetsResponseSchema,
  ListGroupsResponseSchema,
  ListImportDataFilesResponseSchema,
  ListImportJobsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListPreferenceSetsResponseSchema,
  ListReportConfigsResponseSchema,
  ListReportsResponseSchema,
  ListSourcesResponseSchema,
  OperationSchema,
  ReportAssetFramesResponseSchema,
  ReportConfigGroupPreferenceSetAssignmentSchema,
  ReportSummarySchema,
  SourceSchema,
  UpdateAssetRequestSchema,
  UploadFileInfoSchema,
  ValidationReportSchema,
  VirtualMachinePreferencesSchema,
} from '../components'

export const postV1alpha1GroupAddAssets = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{group}:addAssets',
    tags: ['projects'],
    description: 'Adds assets to a group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      group: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'allowExisting?': type('boolean').describe(
        'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
      ),
      'assets?': AssetListSchema,
      'requestId?': type('string').describe(
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1GroupRemoveAssets = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{group}:removeAssets',
    tags: ['projects'],
    description: 'Removes assets from a group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      group: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'allowMissing?': type('boolean').describe(
        'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
      ),
      'assets?': AssetListSchema,
      'requestId?': type('string').describe(
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1Name = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}',
    tags: ['projects'],
    description: 'Gets the details of a source.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'view?': type(
        "'REPORT_VIEW_UNSPECIFIED' | 'REPORT_VIEW_BASIC' | 'REPORT_VIEW_FULL' | 'REPORT_VIEW_STANDARD'",
      ),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1alpha1Name = os
  .route({
    method: 'DELETE',
    path: '/v1alpha1/{name}',
    tags: ['projects'],
    description: 'Deletes a source.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1alpha1Name = os
  .route({
    method: 'PATCH',
    path: '/v1alpha1/{name}',
    tags: ['projects'],
    description: 'Updates the parameters of a source.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string'),
      'updateMask?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The timestamp when the source was created.',
      ),
      'description?': type('string').describe('Free-text description.'),
      'displayName?': type('string').describe('User-friendly display name.'),
      'isManaged?': type('boolean').describe(
        'If `true`, the source is managed by other service(s).',
      ),
      'pendingFrameCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Output only. Number of frames that are still being processed.'),
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The information confidence of the source. The higher the value, the higher the confidence.',
      ),
      'type?': type(
        "'SOURCE_TYPE_UNKNOWN' | 'SOURCE_TYPE_UPLOAD' | 'SOURCE_TYPE_GUEST_OS_SCAN' | 'SOURCE_TYPE_INVENTORY_SCAN' | 'SOURCE_TYPE_CUSTOM'",
      ).describe('Data source type.'),
      'updateTime?': type('string').describe(
        'Output only. The timestamp when the source was last updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameRun = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:run',
    tags: ['projects'],
    description: 'Runs an import job.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string').describe(
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameValidate = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:validate',
    tags: ['projects'],
    description: 'Validates an import job.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string').describe(
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentAssets = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/assets',
    tags: ['projects'],
    description: 'Lists all the assets in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type(
        "'ASSET_VIEW_UNSPECIFIED' | 'ASSET_VIEW_BASIC' | 'ASSET_VIEW_FULL' | 'ASSET_VIEW_STANDARD'",
      ),
    }),
  )
  .output(ListAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentAssetsAggregateValues = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/assets:aggregateValues',
    tags: ['projects'],
    description: 'Aggregates the requested fields based on provided function.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'aggregations?': type(AggregationSchema)
        .array()
        .describe('Array of aggregations to perform. Up to 25 aggregations can be defined.'),
      'filter?': type('string').describe(
        'The aggregation will be performed on assets that match the provided filter.',
      ),
    }),
  )
  .output(AggregateAssetsValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentAssetsBatchDelete = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/assets:batchDelete',
    tags: ['projects'],
    description: 'Deletes list of Assets.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'allowMissing?': type('boolean').describe(
        'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
      ),
      'names?': type('string[]').describe(
        'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
      ),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentAssetsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/assets:batchUpdate',
    tags: ['projects'],
    description: 'Updates the parameters of a list of assets.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requests?': type(UpdateAssetRequestSchema)
        .array()
        .describe(
          'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
        ),
    }),
  )
  .output(BatchUpdateAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentAssetsReportAssetFrames = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/assets:reportAssetFrames',
    tags: ['projects'],
    description: 'Reports a set of frames.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'source?': type('string'),
      'framesData?': type(AssetFrameSchema).array().describe('A repeated field of asset data.'),
    }),
  )
  .output(ReportAssetFramesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentGroups = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/groups',
    tags: ['projects'],
    description: 'Lists all groups in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentGroups = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/groups',
    tags: ['projects'],
    description: 'Creates a new group in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'groupId?': type('string'),
      'requestId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The timestamp when the group was created.',
      ),
      'description?': type('string').describe('The description of the resource.'),
      'displayName?': type('string').describe('User-friendly display name.'),
      'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
      'name?': type('string').describe('Output only. The name of the group.'),
      'updateTime?': type('string').describe(
        'Output only. The timestamp when the group was last updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentImportDataFiles = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/importDataFiles',
    tags: ['projects'],
    description: 'List import data files.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListImportDataFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentImportDataFiles = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/importDataFiles',
    tags: ['projects'],
    description: 'Creates an import data file.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'importDataFileId?': type('string'),
      'requestId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The timestamp when the file was created.',
      ),
      'displayName?': type('string').describe(
        'User-friendly display name. Maximum length is 63 characters.',
      ),
      'format?': type(
        "'IMPORT_JOB_FORMAT_UNSPECIFIED' | 'IMPORT_JOB_FORMAT_CMDB' | 'IMPORT_JOB_FORMAT_RVTOOLS_XLSX' | 'IMPORT_JOB_FORMAT_RVTOOLS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV' | 'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV' | 'IMPORT_JOB_FORMAT_MANUAL_CSV'",
      ).describe('Required. The payload format.'),
      'name?': type('string').describe('Output only. The name of the file.'),
      'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE'").describe(
        'Output only. The state of the import data file.',
      ),
      'uploadFileInfo?': UploadFileInfoSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentImportJobs = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/importJobs',
    tags: ['projects'],
    description: 'Lists all import jobs.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type(
        "'IMPORT_JOB_VIEW_UNSPECIFIED' | 'IMPORT_JOB_VIEW_BASIC' | 'IMPORT_JOB_VIEW_FULL'",
      ),
    }),
  )
  .output(ListImportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentImportJobs = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/importJobs',
    tags: ['projects'],
    description: 'Creates an import job.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'importJobId?': type('string'),
      'requestId?': type('string'),
      'assetSource?': type('string').describe('Required. Reference to a source.'),
      'completeTime?': type('string').describe(
        'Output only. The timestamp when the import job was completed.',
      ),
      'createTime?': type('string').describe(
        'Output only. The timestamp when the import job was created.',
      ),
      'displayName?': type('string').describe(
        'User-friendly display name. Maximum length is 63 characters.',
      ),
      'executionReport?': ExecutionReportSchema,
      'gcsPayload?': GCSPayloadInfoSchema,
      'inlinePayload?': InlinePayloadInfoSchema,
      'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs.'),
      'name?': type('string').describe('Output only. The full name of the import job.'),
      'state?': type(
        "'IMPORT_JOB_STATE_UNSPECIFIED' | 'IMPORT_JOB_STATE_PENDING' | 'IMPORT_JOB_STATE_RUNNING' | 'IMPORT_JOB_STATE_COMPLETED' | 'IMPORT_JOB_STATE_FAILED' | 'IMPORT_JOB_STATE_VALIDATING' | 'IMPORT_JOB_STATE_FAILED_VALIDATION' | 'IMPORT_JOB_STATE_READY'",
      ).describe('Output only. The state of the import job.'),
      'updateTime?': type('string').describe(
        'Output only. The timestamp when the import job was last updated.',
      ),
      'validationReport?': ValidationReportSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentPreferenceSets = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/preferenceSets',
    tags: ['projects'],
    description: 'Lists all the preference sets in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListPreferenceSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentPreferenceSets = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/preferenceSets',
    tags: ['projects'],
    description: 'Creates a new preference set in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'preferenceSetId?': type('string'),
      'requestId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The timestamp when the preference set was created.',
      ),
      'description?': type('string').describe('A description of the preference set.'),
      'displayName?': type('string').describe(
        'User-friendly display name. Maximum length is 63 characters.',
      ),
      'name?': type('string').describe('Output only. Name of the preference set.'),
      'updateTime?': type('string').describe(
        'Output only. The timestamp when the preference set was last updated.',
      ),
      'virtualMachinePreferences?': VirtualMachinePreferencesSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentReportConfigs = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/reportConfigs',
    tags: ['projects'],
    description: 'Lists ReportConfigs in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListReportConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentReportConfigs = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/reportConfigs',
    tags: ['projects'],
    description: 'Creates a report configuration.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'reportConfigId?': type('string'),
      'requestId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The timestamp when the resource was created.',
      ),
      'description?': type('string').describe('Free-text description.'),
      'displayName?': type('string').describe(
        'User-friendly display name. Maximum length is 63 characters.',
      ),
      'groupPreferencesetAssignments?': type(ReportConfigGroupPreferenceSetAssignmentSchema)
        .array()
        .describe('Required. Collection of combinations of groups and preference sets.'),
      'name?': type('string').describe('Output only. Name of resource.'),
      'updateTime?': type('string').describe(
        'Output only. The timestamp when the resource was last updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentReports = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/reports',
    tags: ['projects'],
    description: 'Lists Reports in a given ReportConfig.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type(
        "'REPORT_VIEW_UNSPECIFIED' | 'REPORT_VIEW_BASIC' | 'REPORT_VIEW_FULL' | 'REPORT_VIEW_STANDARD'",
      ),
    }),
  )
  .output(ListReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentReports = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/reports',
    tags: ['projects'],
    description: 'Creates a report.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'reportId?': type('string'),
      'requestId?': type('string'),
      'createTime?': type('string').describe('Output only. Creation timestamp.'),
      'description?': type('string').describe('Free-text description.'),
      'displayName?': type('string').describe(
        'User-friendly display name. Maximum length is 63 characters.',
      ),
      'name?': type('string').describe('Output only. Name of resource.'),
      'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'SUCCEEDED' | 'FAILED'").describe(
        'Report creation state.',
      ),
      'summary?': ReportSummarySchema,
      'type?': type("'TYPE_UNSPECIFIED' | 'TOTAL_COST_OF_OWNERSHIP'").describe('Report type.'),
      'updateTime?': type('string').describe('Output only. Last update timestamp.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentSources = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/sources',
    tags: ['projects'],
    description: 'Lists all the sources in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentSources = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/sources',
    tags: ['projects'],
    description: 'Creates a new source in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'requestId?': type('string'),
      'sourceId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The timestamp when the source was created.',
      ),
      'description?': type('string').describe('Free-text description.'),
      'displayName?': type('string').describe('User-friendly display name.'),
      'isManaged?': type('boolean').describe(
        'If `true`, the source is managed by other service(s).',
      ),
      'name?': type('string').describe('Output only. The full name of the source.'),
      'pendingFrameCount?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Output only. Number of frames that are still being processed.'),
      'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The information confidence of the source. The higher the value, the higher the confidence.',
      ),
      'type?': type(
        "'SOURCE_TYPE_UNKNOWN' | 'SOURCE_TYPE_UPLOAD' | 'SOURCE_TYPE_GUEST_OS_SCAN' | 'SOURCE_TYPE_INVENTORY_SCAN' | 'SOURCE_TYPE_CUSTOM'",
      ).describe('Data source type.'),
      'updateTime?': type('string').describe(
        'Output only. The timestamp when the source was last updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
