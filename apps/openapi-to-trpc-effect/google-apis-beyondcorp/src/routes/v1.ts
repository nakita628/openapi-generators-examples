import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AllocatedConnectionSchema,
  EmptySchema,
  GoogleCloudBeyondcorpAppconnectionsV1AppConnectionApplicationEndpointSchema,
  GoogleCloudBeyondcorpAppconnectionsV1AppConnectionGatewaySchema,
  GoogleCloudBeyondcorpAppconnectionsV1ListAppConnectionsResponseSchema,
  GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseSchema,
  GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema,
  GoogleCloudBeyondcorpAppconnectorsV1ListAppConnectorsResponseSchema,
  GoogleCloudBeyondcorpAppconnectorsV1ResolveInstanceConfigResponseSchema,
  GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  ListAppGatewaysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AppConnectorReportStatus: t.procedure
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
          appConnector: Schema.String,
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            }),
          ),
          resourceInfo: Schema.optionalKey(
            GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema.annotate({
              description: 'Required. Resource info of the connector.',
            }),
          ),
          validateOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. If set, validates request by executing a dry-run which would not alter the resource in any way.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnectorResolveInstanceConfig: t.procedure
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
          appConnector: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudBeyondcorpAppconnectorsV1ResolveInstanceConfigResponseSchema,
      ),
    )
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
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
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
          validateOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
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
          validateOnly: Schema.optionalKey(Schema.Boolean),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when the resource was created.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An arbitrary user-provided name for the AppConnector. Cannot exceed 64 characters.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Optional. Resource labels to represent user provided metadata.',
            }),
          ),
          principalInfo: Schema.optionalKey(
            GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema.annotate({
              description:
                'Required. Principal information about the Identity of the AppConnector.',
            }),
          ),
          resourceInfo: Schema.optionalKey(
            GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema.annotate({
              description: 'Optional. Resource info of the connector.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'CREATING',
              'CREATED',
              'UPDATING',
              'DELETING',
              'DOWN',
            ]).annotate({
              description: 'Output only. The current state of the AppConnector.',
              readOnly: true,
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A unique identifier for the instance generated by the system.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when the resource was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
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
    .output(Schema.toStandardSchemaV1(GoogleCloudLocationListLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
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
    .output(Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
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
  getV1ParentAppConnections: t.procedure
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
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudBeyondcorpAppconnectionsV1ListAppConnectionsResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppConnections: t.procedure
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
          appConnectionId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          applicationEndpoint: Schema.optionalKey(
            GoogleCloudBeyondcorpAppconnectionsV1AppConnectionApplicationEndpointSchema.annotate({
              description:
                'Required. Address of the remote application endpoint for the BeyondCorp AppConnection.',
            }),
          ),
          connectors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional. List of [google.cloud.beyondcorp.v1main.Connector.name] that are authorised to be associated with this AppConnection.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when the resource was created.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An arbitrary user-provided name for the AppConnection. Cannot exceed 64 characters.',
            }),
          ),
          gateway: Schema.optionalKey(
            GoogleCloudBeyondcorpAppconnectionsV1AppConnectionGatewaySchema.annotate({
              description: 'Optional. Gateway used by the AppConnection.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Optional. Resource labels to represent user provided metadata.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Unique resource name of the AppConnection. The name is ignored when creating a AppConnection.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'CREATING',
              'CREATED',
              'UPDATING',
              'DELETING',
              'DOWN',
            ]).annotate({
              description: 'Output only. The current state of the AppConnection.',
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['TYPE_UNSPECIFIED', 'TCP_PROXY']).annotate({
              description: 'Required. The type of network connectivity used by the AppConnection.',
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A unique identifier for the instance generated by the system.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when the resource was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAppConnectionsResolve: t.procedure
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
          appConnectorId: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAppConnectors: t.procedure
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
    .output(
      Schema.toStandardSchemaV1(
        GoogleCloudBeyondcorpAppconnectorsV1ListAppConnectorsResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppConnectors: t.procedure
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
          appConnectorId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when the resource was created.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An arbitrary user-provided name for the AppConnector. Cannot exceed 64 characters.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Optional. Resource labels to represent user provided metadata.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Unique resource name of the AppConnector. The name is ignored when creating a AppConnector.',
            }),
          ),
          principalInfo: Schema.optionalKey(
            GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema.annotate({
              description:
                'Required. Principal information about the Identity of the AppConnector.',
            }),
          ),
          resourceInfo: Schema.optionalKey(
            GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema.annotate({
              description: 'Optional. Resource info of the connector.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'CREATING',
              'CREATED',
              'UPDATING',
              'DELETING',
              'DOWN',
            ]).annotate({
              description: 'Output only. The current state of the AppConnector.',
              readOnly: true,
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A unique identifier for the instance generated by the system.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when the resource was last modified.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAppGateways: t.procedure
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
    .output(Schema.toStandardSchemaV1(ListAppGatewaysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppGateways: t.procedure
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
          appGatewayId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          allocatedConnections: Schema.optionalKey(
            Schema.Array(AllocatedConnectionSchema).annotate({
              description: 'Output only. A list of connections allocated for the Gateway',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when the resource was created.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An arbitrary user-provided name for the AppGateway. Cannot exceed 64 characters.',
            }),
          ),
          hostType: Schema.optionalKey(
            Schema.Literals(['HOST_TYPE_UNSPECIFIED', 'GCP_REGIONAL_MIG']).annotate({
              description: 'Required. The type of hosting used by the AppGateway.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Optional. Resource labels to represent user provided metadata.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Unique resource name of the AppGateway. The name is ignored when creating an AppGateway.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'CREATING',
              'CREATED',
              'UPDATING',
              'DELETING',
              'DOWN',
            ]).annotate({
              description: 'Output only. The current state of the AppGateway.',
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['TYPE_UNSPECIFIED', 'TCP_PROXY']).annotate({
              description: 'Required. The type of network connectivity used by the AppGateway.',
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A unique identifier for the instance generated by the system.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Timestamp when the resource was last modified.',
              readOnly: true,
            }),
          ),
          uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Server-defined URI for this resource.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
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
          resource: Schema.String,
          'options.requestedPolicyVersion': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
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
          resource: Schema.String,
          policy: Schema.optionalKey(
            GoogleIamV1PolicySchema.annotate({
              description:
                'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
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
          resource: Schema.String,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
