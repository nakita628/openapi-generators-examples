import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  postV1alpha1GroupAddAssets: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{group}:addAssets',
      tags: ['projects'],
      description: 'Adds assets to a group.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        group: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowExisting: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
            ),
          ),
        ),
        assets: v.optional(AssetListSchema),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1alpha1GroupRemoveAssets: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{group}:removeAssets',
      tags: ['projects'],
      description: 'Removes assets from a group.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        group: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMissing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
            ),
          ),
        ),
        assets: v.optional(AssetListSchema),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1alpha1Name: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description: 'Gets the details of a source.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'REPORT_VIEW_UNSPECIFIED',
            'REPORT_VIEW_BASIC',
            'REPORT_VIEW_FULL',
            'REPORT_VIEW_STANDARD',
          ]),
        ),
      }),
    )
    .output(SourceSchema),
  deleteV1alpha1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description: 'Deletes a source.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestId: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  patchV1alpha1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description: 'Updates the parameters of a source.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the source was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Free-text description.'))),
        displayName: v.optional(v.pipe(v.string(), v.description('User-friendly display name.'))),
        isManaged: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If `true`, the source is managed by other service(s).'),
          ),
        ),
        pendingFrameCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. Number of frames that are still being processed.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The information confidence of the source. The higher the value, the higher the confidence.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'SOURCE_TYPE_UNKNOWN',
              'SOURCE_TYPE_UPLOAD',
              'SOURCE_TYPE_GUEST_OS_SCAN',
              'SOURCE_TYPE_INVENTORY_SCAN',
              'SOURCE_TYPE_CUSTOM',
            ]),
            v.description('Data source type.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the source was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1alpha1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1alpha1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema),
  postV1alpha1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV1alpha1NameRun: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:run',
      tags: ['projects'],
      description: 'Runs an import job.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1alpha1NameValidate: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:validate',
      tags: ['projects'],
      description: 'Validates an import job.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentAssets: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/assets',
      tags: ['projects'],
      description: 'Lists all the assets in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'ASSET_VIEW_UNSPECIFIED',
            'ASSET_VIEW_BASIC',
            'ASSET_VIEW_FULL',
            'ASSET_VIEW_STANDARD',
          ]),
        ),
      }),
    )
    .output(ListAssetsResponseSchema),
  postV1alpha1ParentAssetsAggregateValues: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/assets:aggregateValues',
      tags: ['projects'],
      description: 'Aggregates the requested fields based on provided function.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        aggregations: v.optional(
          v.pipe(
            v.array(AggregationSchema),
            v.description(
              'Array of aggregations to perform. Up to 25 aggregations can be defined.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The aggregation will be performed on assets that match the provided filter.',
            ),
          ),
        ),
      }),
    )
    .output(AggregateAssetsValuesResponseSchema),
  postV1alpha1ParentAssetsBatchDelete: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/assets:batchDelete',
      tags: ['projects'],
      description: 'Deletes list of Assets.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowMissing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
            ),
          ),
        ),
        names: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
            ),
          ),
        ),
      }),
    )
    .output(EmptySchema),
  postV1alpha1ParentAssetsBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/assets:batchUpdate',
      tags: ['projects'],
      description: 'Updates the parameters of a list of assets.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requests: v.optional(
          v.pipe(
            v.array(UpdateAssetRequestSchema),
            v.description(
              'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
            ),
          ),
        ),
      }),
    )
    .output(BatchUpdateAssetsResponseSchema),
  postV1alpha1ParentAssetsReportAssetFrames: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/assets:reportAssetFrames',
      tags: ['projects'],
      description: 'Reports a set of frames.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        source: v.optional(v.string()),
        framesData: v.optional(
          v.pipe(v.array(AssetFrameSchema), v.description('A repeated field of asset data.')),
        ),
      }),
    )
    .output(ReportAssetFramesResponseSchema),
  getV1alpha1ParentGroups: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/groups',
      tags: ['projects'],
      description: 'Lists all groups in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListGroupsResponseSchema),
  postV1alpha1ParentGroups: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/groups',
      tags: ['projects'],
      description: 'Creates a new group in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        groupId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the group was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the resource.')),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('User-friendly display name.'))),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the group.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the group was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentImportDataFiles: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/importDataFiles',
      tags: ['projects'],
      description: 'List import data files.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListImportDataFilesResponseSchema),
  postV1alpha1ParentImportDataFiles: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/importDataFiles',
      tags: ['projects'],
      description: 'Creates an import data file.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        importDataFileId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the file was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('User-friendly display name. Maximum length is 63 characters.'),
          ),
        ),
        format: v.optional(
          v.pipe(
            v.picklist([
              'IMPORT_JOB_FORMAT_UNSPECIFIED',
              'IMPORT_JOB_FORMAT_CMDB',
              'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
              'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
              'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
              'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
              'IMPORT_JOB_FORMAT_MANUAL_CSV',
            ]),
            v.description('Required. The payload format.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the file.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE']),
            v.description('Output only. The state of the import data file.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uploadFileInfo: v.optional(UploadFileInfoSchema),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentImportJobs: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/importJobs',
      tags: ['projects'],
      description: 'Lists all import jobs.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'IMPORT_JOB_VIEW_UNSPECIFIED',
            'IMPORT_JOB_VIEW_BASIC',
            'IMPORT_JOB_VIEW_FULL',
          ]),
        ),
      }),
    )
    .output(ListImportJobsResponseSchema),
  postV1alpha1ParentImportJobs: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/importJobs',
      tags: ['projects'],
      description: 'Creates an import job.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        importJobId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        assetSource: v.optional(
          v.pipe(v.string(), v.description('Required. Reference to a source.')),
        ),
        completeTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the import job was completed.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the import job was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('User-friendly display name. Maximum length is 63 characters.'),
          ),
        ),
        executionReport: v.optional(ExecutionReportSchema),
        gcsPayload: v.optional(GCSPayloadInfoSchema),
        inlinePayload: v.optional(InlinePayloadInfoSchema),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The full name of the import job.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'IMPORT_JOB_STATE_UNSPECIFIED',
              'IMPORT_JOB_STATE_PENDING',
              'IMPORT_JOB_STATE_RUNNING',
              'IMPORT_JOB_STATE_COMPLETED',
              'IMPORT_JOB_STATE_FAILED',
              'IMPORT_JOB_STATE_VALIDATING',
              'IMPORT_JOB_STATE_FAILED_VALIDATION',
              'IMPORT_JOB_STATE_READY',
            ]),
            v.description('Output only. The state of the import job.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the import job was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        validationReport: v.optional(ValidationReportSchema),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentPreferenceSets: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/preferenceSets',
      tags: ['projects'],
      description: 'Lists all the preference sets in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListPreferenceSetsResponseSchema),
  postV1alpha1ParentPreferenceSets: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/preferenceSets',
      tags: ['projects'],
      description: 'Creates a new preference set in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        preferenceSetId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the preference set was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the preference set.')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('User-friendly display name. Maximum length is 63 characters.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Name of the preference set.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the preference set was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        virtualMachinePreferences: v.optional(VirtualMachinePreferencesSchema),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentReportConfigs: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/reportConfigs',
      tags: ['projects'],
      description: 'Lists ReportConfigs in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListReportConfigsResponseSchema),
  postV1alpha1ParentReportConfigs: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/reportConfigs',
      tags: ['projects'],
      description: 'Creates a report configuration.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        reportConfigId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the resource was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Free-text description.'))),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('User-friendly display name. Maximum length is 63 characters.'),
          ),
        ),
        groupPreferencesetAssignments: v.optional(
          v.pipe(
            v.array(ReportConfigGroupPreferenceSetAssignmentSchema),
            v.description('Required. Collection of combinations of groups and preference sets.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Name of resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the resource was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentReports: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/reports',
      tags: ['projects'],
      description: 'Lists Reports in a given ReportConfig.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'REPORT_VIEW_UNSPECIFIED',
            'REPORT_VIEW_BASIC',
            'REPORT_VIEW_FULL',
            'REPORT_VIEW_STANDARD',
          ]),
        ),
      }),
    )
    .output(ListReportsResponseSchema),
  postV1alpha1ParentReports: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/reports',
      tags: ['projects'],
      description: 'Creates a report.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        reportId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Creation timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Free-text description.'))),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('User-friendly display name. Maximum length is 63 characters.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Name of resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'SUCCEEDED', 'FAILED']),
            v.description('Report creation state.'),
          ),
        ),
        summary: v.optional(ReportSummarySchema),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'TOTAL_COST_OF_OWNERSHIP']),
            v.description('Report type.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Last update timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentSources: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/sources',
      tags: ['projects'],
      description: 'Lists all the sources in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListSourcesResponseSchema),
  postV1alpha1ParentSources: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/sources',
      tags: ['projects'],
      description: 'Creates a new source in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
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
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestId: v.optional(v.string()),
        sourceId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the source was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Free-text description.'))),
        displayName: v.optional(v.pipe(v.string(), v.description('User-friendly display name.'))),
        isManaged: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If `true`, the source is managed by other service(s).'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The full name of the source.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pendingFrameCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. Number of frames that are still being processed.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The information confidence of the source. The higher the value, the higher the confidence.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'SOURCE_TYPE_UNKNOWN',
              'SOURCE_TYPE_UPLOAD',
              'SOURCE_TYPE_GUEST_OS_SCAN',
              'SOURCE_TYPE_INVENTORY_SCAN',
              'SOURCE_TYPE_CUSTOM',
            ]),
            v.description('Data source type.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the source was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
}
