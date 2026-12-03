import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postV1AppConnectorReportStatus = os
  .route({
    method: 'POST',
    path: '/v1/{appConnector}:reportStatus',
    tags: ['projects'],
    description: 'Report status for a given connector.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      appConnector: type('string'),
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
        'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      ),
      'resourceInfo?': GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema,
      'validateOnly?': type('boolean').describe(
        'Optional. If set, validates request by executing a dry-run which would not alter the resource in any way.',
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppConnectorResolveInstanceConfig = os
  .route({
    method: 'GET',
    path: '/v1/{appConnector}:resolveInstanceConfig',
    tags: ['projects'],
    description:
      'Gets instance configuration for a given AppConnector. An internal method called by a AppConnector to get its container config.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      appConnector: type('string'),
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
  .output(GoogleCloudBeyondcorpAppconnectorsV1ResolveInstanceConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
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
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Updates the parameters of a single AppConnector.',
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createTime?': type('string').describe(
        'Output only. Timestamp when the resource was created.',
      ),
      'displayName?': type('string').describe(
        'Optional. An arbitrary user-provided name for the AppConnector. Cannot exceed 64 characters.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Optional. Resource labels to represent user provided metadata.',
      ),
      'principalInfo?': GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema,
      'resourceInfo?': GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema,
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'CREATED' | 'UPDATING' | 'DELETING' | 'DOWN'",
      ).describe('Output only. The current state of the AppConnector.'),
      'uid?': type('string').describe(
        'Output only. A unique identifier for the instance generated by the system.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Timestamp when the resource was last modified.',
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1/{name}/locations',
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
  .output(GoogleCloudLocationListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1/{name}/operations',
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
  .output(GoogleLongrunningListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1/{name}:cancel',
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

export const getV1ParentAppConnections = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/appConnections',
    tags: ['projects'],
    description: 'Lists AppConnections in a given project and location.',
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
  .output(GoogleCloudBeyondcorpAppconnectionsV1ListAppConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentAppConnections = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/appConnections',
    tags: ['projects'],
    description: 'Creates a new AppConnection in a given project and location.',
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
      'appConnectionId?': type('string'),
      'requestId?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'applicationEndpoint?':
        GoogleCloudBeyondcorpAppconnectionsV1AppConnectionApplicationEndpointSchema,
      'connectors?': type('string[]').describe(
        'Optional. List of [google.cloud.beyondcorp.v1main.Connector.name] that are authorised to be associated with this AppConnection.',
      ),
      'createTime?': type('string').describe(
        'Output only. Timestamp when the resource was created.',
      ),
      'displayName?': type('string').describe(
        'Optional. An arbitrary user-provided name for the AppConnection. Cannot exceed 64 characters.',
      ),
      'gateway?': GoogleCloudBeyondcorpAppconnectionsV1AppConnectionGatewaySchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'Optional. Resource labels to represent user provided metadata.',
      ),
      'name?': type('string').describe(
        'Required. Unique resource name of the AppConnection. The name is ignored when creating a AppConnection.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'CREATED' | 'UPDATING' | 'DELETING' | 'DOWN'",
      ).describe('Output only. The current state of the AppConnection.'),
      'type?': type("'TYPE_UNSPECIFIED' | 'TCP_PROXY'").describe(
        'Required. The type of network connectivity used by the AppConnection.',
      ),
      'uid?': type('string').describe(
        'Output only. A unique identifier for the instance generated by the system.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Timestamp when the resource was last modified.',
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAppConnectionsResolve = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/appConnections:resolve',
    tags: ['projects'],
    description:
      'Resolves AppConnections details for a given AppConnector. An internal method called by a connector to find AppConnections to connect to.',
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
      'appConnectorId?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudBeyondcorpAppconnectionsV1ResolveAppConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAppConnectors = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/appConnectors',
    tags: ['projects'],
    description: 'Lists AppConnectors in a given project and location.',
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
  .output(GoogleCloudBeyondcorpAppconnectorsV1ListAppConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentAppConnectors = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/appConnectors',
    tags: ['projects'],
    description: 'Creates a new AppConnector in a given project and location.',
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
      'appConnectorId?': type('string'),
      'requestId?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createTime?': type('string').describe(
        'Output only. Timestamp when the resource was created.',
      ),
      'displayName?': type('string').describe(
        'Optional. An arbitrary user-provided name for the AppConnector. Cannot exceed 64 characters.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Optional. Resource labels to represent user provided metadata.',
      ),
      'name?': type('string').describe(
        'Required. Unique resource name of the AppConnector. The name is ignored when creating a AppConnector.',
      ),
      'principalInfo?': GoogleCloudBeyondcorpAppconnectorsV1AppConnectorPrincipalInfoSchema,
      'resourceInfo?': GoogleCloudBeyondcorpAppconnectorsV1ResourceInfoSchema,
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'CREATED' | 'UPDATING' | 'DELETING' | 'DOWN'",
      ).describe('Output only. The current state of the AppConnector.'),
      'uid?': type('string').describe(
        'Output only. A unique identifier for the instance generated by the system.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Timestamp when the resource was last modified.',
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAppGateways = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/appGateways',
    tags: ['projects'],
    description: 'Lists AppGateways in a given project and location.',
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
  .output(ListAppGatewaysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentAppGateways = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/appGateways',
    tags: ['projects'],
    description: 'Creates a new AppGateway in a given project and location.',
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
      'appGatewayId?': type('string'),
      'requestId?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allocatedConnections?': type(AllocatedConnectionSchema)
        .array()
        .describe('Output only. A list of connections allocated for the Gateway'),
      'createTime?': type('string').describe(
        'Output only. Timestamp when the resource was created.',
      ),
      'displayName?': type('string').describe(
        'Optional. An arbitrary user-provided name for the AppGateway. Cannot exceed 64 characters.',
      ),
      'hostType?': type("'HOST_TYPE_UNSPECIFIED' | 'GCP_REGIONAL_MIG'").describe(
        'Required. The type of hosting used by the AppGateway.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Optional. Resource labels to represent user provided metadata.',
      ),
      'name?': type('string').describe(
        'Required. Unique resource name of the AppGateway. The name is ignored when creating an AppGateway.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'CREATED' | 'UPDATING' | 'DELETING' | 'DOWN'",
      ).describe('Output only. The current state of the AppGateway.'),
      'type?': type("'TYPE_UNSPECIFIED' | 'TCP_PROXY'").describe(
        'Required. The type of network connectivity used by the AppGateway.',
      ),
      'uid?': type('string').describe(
        'Output only. A unique identifier for the instance generated by the system.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Timestamp when the resource was last modified.',
      ),
      'uri?': type('string').describe('Output only. Server-defined URI for this resource.'),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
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
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(GoogleIamV1PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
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
      'policy?': GoogleIamV1PolicySchema,
      'updateMask?': type('string').describe(
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      ),
    }),
  )
  .output(GoogleIamV1PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:testIamPermissions',
    tags: ['projects'],
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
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
      'permissions?': type('string[]').describe(
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      ),
    }),
  )
  .output(GoogleIamV1TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
