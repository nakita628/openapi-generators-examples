import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        group: z.string(),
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
        allowExisting: z
          .boolean()
          .meta({
            description:
              'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
          })
          .exactOptional(),
        assets: AssetListSchema.exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
          })
          .exactOptional(),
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
      z.object({
        group: z.string(),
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
        allowMissing: z
          .boolean()
          .meta({
            description:
              'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
          })
          .exactOptional(),
        assets: AssetListSchema.exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
          })
          .exactOptional(),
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
        view: z
          .enum([
            'REPORT_VIEW_UNSPECIFIED',
            'REPORT_VIEW_BASIC',
            'REPORT_VIEW_FULL',
            'REPORT_VIEW_STANDARD',
          ])
          .exactOptional(),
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
        requestId: z.string().exactOptional(),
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
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the source was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Free-text description.' }).exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User-friendly display name.' })
          .exactOptional(),
        isManaged: z
          .boolean()
          .meta({ description: 'If `true`, the source is managed by other service(s).' })
          .exactOptional(),
        pendingFrameCount: z
          .int32()
          .meta({
            description: 'Output only. Number of frames that are still being processed.',
            readOnly: true,
          })
          .exactOptional(),
        priority: z
          .int32()
          .meta({
            description:
              'The information confidence of the source. The higher the value, the higher the confidence.',
          })
          .exactOptional(),
        type: z
          .enum([
            'SOURCE_TYPE_UNKNOWN',
            'SOURCE_TYPE_UPLOAD',
            'SOURCE_TYPE_GUEST_OS_SCAN',
            'SOURCE_TYPE_INVENTORY_SCAN',
            'SOURCE_TYPE_CUSTOM',
          ])
          .meta({ description: 'Data source type.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the source was last updated.',
            readOnly: true,
          })
          .exactOptional(),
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
        requestId: z
          .string()
          .meta({
            description:
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
          })
          .exactOptional(),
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
        requestId: z
          .string()
          .meta({
            description:
              'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
          })
          .exactOptional(),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z
          .enum([
            'ASSET_VIEW_UNSPECIFIED',
            'ASSET_VIEW_BASIC',
            'ASSET_VIEW_FULL',
            'ASSET_VIEW_STANDARD',
          ])
          .exactOptional(),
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
        aggregations: z
          .array(AggregationSchema)
          .meta({
            description: 'Array of aggregations to perform. Up to 25 aggregations can be defined.',
          })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'The aggregation will be performed on assets that match the provided filter.',
          })
          .exactOptional(),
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
        allowMissing: z
          .boolean()
          .meta({
            description:
              'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
          })
          .exactOptional(),
        names: z
          .array(z.string())
          .meta({
            description:
              'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
          })
          .exactOptional(),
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
        requests: z
          .array(UpdateAssetRequestSchema)
          .meta({
            description:
              'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
          })
          .exactOptional(),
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
        source: z.string().exactOptional(),
        framesData: z
          .array(AssetFrameSchema)
          .meta({ description: 'A repeated field of asset data.' })
          .exactOptional(),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
        groupId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the group was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the resource.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User-friendly display name.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels as key value pairs.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The name of the group.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the group was last updated.',
            readOnly: true,
          })
          .exactOptional(),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
        importDataFileId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the file was created.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
          .exactOptional(),
        format: z
          .enum([
            'IMPORT_JOB_FORMAT_UNSPECIFIED',
            'IMPORT_JOB_FORMAT_CMDB',
            'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
            'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
            'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
            'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
            'IMPORT_JOB_FORMAT_MANUAL_CSV',
          ])
          .meta({ description: 'Required. The payload format.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The name of the file.', readOnly: true })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE'])
          .meta({ description: 'Output only. The state of the import data file.', readOnly: true })
          .exactOptional(),
        uploadFileInfo: UploadFileInfoSchema.exactOptional(),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z
          .enum(['IMPORT_JOB_VIEW_UNSPECIFIED', 'IMPORT_JOB_VIEW_BASIC', 'IMPORT_JOB_VIEW_FULL'])
          .exactOptional(),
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
        importJobId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        assetSource: z
          .string()
          .meta({ description: 'Required. Reference to a source.' })
          .exactOptional(),
        completeTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the import job was completed.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the import job was created.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
          .exactOptional(),
        executionReport: ExecutionReportSchema.exactOptional(),
        gcsPayload: GCSPayloadInfoSchema.exactOptional(),
        inlinePayload: InlinePayloadInfoSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels as key value pairs.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The full name of the import job.', readOnly: true })
          .exactOptional(),
        state: z
          .enum([
            'IMPORT_JOB_STATE_UNSPECIFIED',
            'IMPORT_JOB_STATE_PENDING',
            'IMPORT_JOB_STATE_RUNNING',
            'IMPORT_JOB_STATE_COMPLETED',
            'IMPORT_JOB_STATE_FAILED',
            'IMPORT_JOB_STATE_VALIDATING',
            'IMPORT_JOB_STATE_FAILED_VALIDATION',
            'IMPORT_JOB_STATE_READY',
          ])
          .meta({ description: 'Output only. The state of the import job.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the import job was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        validationReport: ValidationReportSchema.exactOptional(),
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
        orderBy: z.string().exactOptional(),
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
        preferenceSetId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the preference set was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the preference set.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. Name of the preference set.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the preference set was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        virtualMachinePreferences: VirtualMachinePreferencesSchema.exactOptional(),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
        reportConfigId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Free-text description.' }).exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
          .exactOptional(),
        groupPreferencesetAssignments: z
          .array(ReportConfigGroupPreferenceSetAssignmentSchema)
          .meta({
            description: 'Required. Collection of combinations of groups and preference sets.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. Name of resource.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the resource was last updated.',
            readOnly: true,
          })
          .exactOptional(),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z
          .enum([
            'REPORT_VIEW_UNSPECIFIED',
            'REPORT_VIEW_BASIC',
            'REPORT_VIEW_FULL',
            'REPORT_VIEW_STANDARD',
          ])
          .exactOptional(),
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
        reportId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Creation timestamp.', readOnly: true })
          .exactOptional(),
        description: z.string().meta({ description: 'Free-text description.' }).exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User-friendly display name. Maximum length is 63 characters.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. Name of resource.', readOnly: true })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'PENDING', 'SUCCEEDED', 'FAILED'])
          .meta({ description: 'Report creation state.' })
          .exactOptional(),
        summary: ReportSummarySchema.exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'TOTAL_COST_OF_OWNERSHIP'])
          .meta({ description: 'Report type.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. Last update timestamp.', readOnly: true })
          .exactOptional(),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
        requestId: z.string().exactOptional(),
        sourceId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the source was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Free-text description.' }).exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User-friendly display name.' })
          .exactOptional(),
        isManaged: z
          .boolean()
          .meta({ description: 'If `true`, the source is managed by other service(s).' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The full name of the source.', readOnly: true })
          .exactOptional(),
        pendingFrameCount: z
          .int32()
          .meta({
            description: 'Output only. Number of frames that are still being processed.',
            readOnly: true,
          })
          .exactOptional(),
        priority: z
          .int32()
          .meta({
            description:
              'The information confidence of the source. The higher the value, the higher the confidence.',
          })
          .exactOptional(),
        type: z
          .enum([
            'SOURCE_TYPE_UNKNOWN',
            'SOURCE_TYPE_UPLOAD',
            'SOURCE_TYPE_GUEST_OS_SCAN',
            'SOURCE_TYPE_INVENTORY_SCAN',
            'SOURCE_TYPE_CUSTOM',
          ])
          .meta({ description: 'Data source type.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the source was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
}
