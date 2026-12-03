import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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

const t = initTRPC.create()

export const v1alpha1Router = t.router({
  postV1alpha1GroupAddAssets: t.procedure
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
          group: Schema.String,
          allowExisting: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. When this value is set to `false` and one of the given assets is already an existing member of the group, the operation fails with an `Already Exists` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
            }),
          ),
          assets: Schema.optionalKey(
            AssetListSchema.annotate({
              description:
                'Required. List of assets to be added. The maximum number of assets that can be added in a single request is 1000.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1GroupRemoveAssets: t.procedure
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
          group: Schema.String,
          allowMissing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. When this value is set to `false` and one of the given assets is not an existing member of the group, the operation fails with a `Not Found` error. When set to `true` this situation is silently ignored by the server. Default value is `false`.',
            }),
          ),
          assets: Schema.optionalKey(
            AssetListSchema.annotate({
              description:
                'Required. List of assets to be removed. The maximum number of assets that can be removed in a single request is 1000.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1Name: t.procedure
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
          view: Schema.optionalKey(
            Schema.Literals([
              'REPORT_VIEW_UNSPECIFIED',
              'REPORT_VIEW_BASIC',
              'REPORT_VIEW_FULL',
              'REPORT_VIEW_STANDARD',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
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
          requestId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1Name: t.procedure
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
          requestId: Schema.optionalKey(Schema.String),
          updateMask: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the source was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free-text description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-friendly display name.' }),
          ),
          isManaged: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, the source is managed by other service(s).',
            }),
          ),
          pendingFrameCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. Number of frames that are still being processed.',
              readOnly: true,
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The information confidence of the source. The higher the value, the higher the confidence.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'SOURCE_TYPE_UNKNOWN',
              'SOURCE_TYPE_UPLOAD',
              'SOURCE_TYPE_GUEST_OS_SCAN',
              'SOURCE_TYPE_INVENTORY_SCAN',
              'SOURCE_TYPE_CUSTOM',
            ]).annotate({ description: 'Data source type.' }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the source was last updated.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameLocations: t.procedure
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
    .output(Schema.toStandardSchemaV1(ListLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameOperations: t.procedure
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
  postV1alpha1NameCancel: t.procedure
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
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameRun: t.procedure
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
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameValidate: t.procedure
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
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentAssets: t.procedure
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
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'ASSET_VIEW_UNSPECIFIED',
              'ASSET_VIEW_BASIC',
              'ASSET_VIEW_FULL',
              'ASSET_VIEW_STANDARD',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAssetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentAssetsAggregateValues: t.procedure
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
          aggregations: Schema.optionalKey(
            Schema.Array(AggregationSchema).annotate({
              description:
                'Array of aggregations to perform. Up to 25 aggregations can be defined.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The aggregation will be performed on assets that match the provided filter.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AggregateAssetsValuesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentAssetsBatchDelete: t.procedure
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
          allowMissing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. When this value is set to `true` the request is a no-op for non-existing assets. See https://google.aip.dev/135#delete-if-existing for additional details. Default value is `false`.',
            }),
          ),
          names: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Required. The IDs of the assets to delete. A maximum of 10 assets can be deleted in a batch. format: projects/{project}/locations/{location}/asset/{name}.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentAssetsBatchUpdate: t.procedure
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
          requests: Schema.optionalKey(
            Schema.Array(UpdateAssetRequestSchema).annotate({
              description:
                'Required. The request message specifying the resources to update. A maximum of 1000 assets can be modified in a batch.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchUpdateAssetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentAssetsReportAssetFrames: t.procedure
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
          source: Schema.optionalKey(Schema.String),
          framesData: Schema.optionalKey(
            Schema.Array(AssetFrameSchema).annotate({
              description: 'A repeated field of asset data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportAssetFramesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentGroups: t.procedure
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
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentGroups: t.procedure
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
          groupId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the group was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the resource.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-friendly display name.' }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Labels as key value pairs.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The name of the group.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the group was last updated.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentImportDataFiles: t.procedure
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
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImportDataFilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentImportDataFiles: t.procedure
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
          importDataFileId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the file was created.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-friendly display name. Maximum length is 63 characters.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'IMPORT_JOB_FORMAT_UNSPECIFIED',
              'IMPORT_JOB_FORMAT_CMDB',
              'IMPORT_JOB_FORMAT_RVTOOLS_XLSX',
              'IMPORT_JOB_FORMAT_RVTOOLS_CSV',
              'IMPORT_JOB_FORMAT_EXPORTED_AWS_CSV',
              'IMPORT_JOB_FORMAT_EXPORTED_AZURE_CSV',
              'IMPORT_JOB_FORMAT_MANUAL_CSV',
            ]).annotate({ description: 'Required. The payload format.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The name of the file.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE']).annotate({
              description: 'Output only. The state of the import data file.',
              readOnly: true,
            }),
          ),
          uploadFileInfo: Schema.optionalKey(
            UploadFileInfoSchema.annotate({
              description: 'Information about a file that is uploaded to a storage service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentImportJobs: t.procedure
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
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'IMPORT_JOB_VIEW_UNSPECIFIED',
              'IMPORT_JOB_VIEW_BASIC',
              'IMPORT_JOB_VIEW_FULL',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImportJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentImportJobs: t.procedure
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
          importJobId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          assetSource: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. Reference to a source.' }),
          ),
          completeTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the import job was completed.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the import job was created.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-friendly display name. Maximum length is 63 characters.',
            }),
          ),
          executionReport: Schema.optionalKey(
            ExecutionReportSchema.annotate({
              description: 'Output only. The report with the results of running the import job.',
              readOnly: true,
            }),
          ),
          gcsPayload: Schema.optionalKey(
            GCSPayloadInfoSchema.annotate({
              description: 'The payload is in Google Cloud Storage.',
            }),
          ),
          inlinePayload: Schema.optionalKey(
            InlinePayloadInfoSchema.annotate({
              description:
                'The payload is included in the request, mainly used for small import jobs.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Labels as key value pairs.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The full name of the import job.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'IMPORT_JOB_STATE_UNSPECIFIED',
              'IMPORT_JOB_STATE_PENDING',
              'IMPORT_JOB_STATE_RUNNING',
              'IMPORT_JOB_STATE_COMPLETED',
              'IMPORT_JOB_STATE_FAILED',
              'IMPORT_JOB_STATE_VALIDATING',
              'IMPORT_JOB_STATE_FAILED_VALIDATION',
              'IMPORT_JOB_STATE_READY',
            ]).annotate({
              description: 'Output only. The state of the import job.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the import job was last updated.',
              readOnly: true,
            }),
          ),
          validationReport: Schema.optionalKey(
            ValidationReportSchema.annotate({
              description: 'Output only. The report with the validation results of the import job.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentPreferenceSets: t.procedure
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
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPreferenceSetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentPreferenceSets: t.procedure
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
          preferenceSetId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the preference set was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the preference set.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-friendly display name. Maximum length is 63 characters.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Name of the preference set.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the preference set was last updated.',
              readOnly: true,
            }),
          ),
          virtualMachinePreferences: Schema.optionalKey(
            VirtualMachinePreferencesSchema.annotate({
              description:
                'A set of preferences that applies to all virtual machines in the context.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentReportConfigs: t.procedure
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
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListReportConfigsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentReportConfigs: t.procedure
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
          reportConfigId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the resource was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free-text description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-friendly display name. Maximum length is 63 characters.',
            }),
          ),
          groupPreferencesetAssignments: Schema.optionalKey(
            Schema.Array(ReportConfigGroupPreferenceSetAssignmentSchema).annotate({
              description: 'Required. Collection of combinations of groups and preference sets.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Name of resource.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the resource was last updated.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentReports: t.procedure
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
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'REPORT_VIEW_UNSPECIFIED',
              'REPORT_VIEW_BASIC',
              'REPORT_VIEW_FULL',
              'REPORT_VIEW_STANDARD',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListReportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentReports: t.procedure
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
          reportId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Creation timestamp.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free-text description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-friendly display name. Maximum length is 63 characters.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Name of resource.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'SUCCEEDED', 'FAILED']).annotate({
              description: 'Report creation state.',
            }),
          ),
          summary: Schema.optionalKey(
            ReportSummarySchema.annotate({
              description: 'Output only. Summary view of the Report.',
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['TYPE_UNSPECIFIED', 'TOTAL_COST_OF_OWNERSHIP']).annotate({
              description: 'Report type.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Last update timestamp.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentSources: t.procedure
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
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentSources: t.procedure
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
          requestId: Schema.optionalKey(Schema.String),
          sourceId: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the source was created.',
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free-text description.' }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-friendly display name.' }),
          ),
          isManaged: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, the source is managed by other service(s).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The full name of the source.',
              readOnly: true,
            }),
          ),
          pendingFrameCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Output only. Number of frames that are still being processed.',
              readOnly: true,
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The information confidence of the source. The higher the value, the higher the confidence.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'SOURCE_TYPE_UNKNOWN',
              'SOURCE_TYPE_UPLOAD',
              'SOURCE_TYPE_GUEST_OS_SCAN',
              'SOURCE_TYPE_INVENTORY_SCAN',
              'SOURCE_TYPE_CUSTOM',
            ]).annotate({ description: 'Data source type.' }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The timestamp when the source was last updated.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
