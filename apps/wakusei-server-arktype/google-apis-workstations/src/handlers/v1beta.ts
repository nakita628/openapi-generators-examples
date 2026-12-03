import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ContainerSchema,
  CustomerEncryptionKeySchema,
  GenerateAccessTokenResponseSchema,
  GoogleProtobufEmptySchema,
  HostSchema,
  ListOperationsResponseSchema,
  ListUsableWorkstationConfigsResponseSchema,
  ListUsableWorkstationsResponseSchema,
  ListWorkstationClustersResponseSchema,
  ListWorkstationConfigsResponseSchema,
  ListWorkstationsResponseSchema,
  OperationSchema,
  PersistentDirectorySchema,
  PolicySchema,
  PrivateClusterConfigSchema,
  StatusSchema,
  TestIamPermissionsResponseSchema,
  WorkstationSchema,
} from '../components'

export const getV1betaName = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Returns the requested workstation.',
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
  .output(WorkstationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1betaName = os
  .route({
    method: 'DELETE',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Deletes the specified workstation.',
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
      'etag?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1betaName = os
  .route({
    method: 'PATCH',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Updates an existing workstation.',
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
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'updateMask?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'annotations?': type({ '[string]': 'string' }).describe('Client-specified annotations.'),
      'createTime?': type('string').describe('Output only. Time when this resource was created.'),
      'deleteTime?': type('string').describe(
        'Output only. Time when this resource was soft-deleted.',
      ),
      'displayName?': type('string').describe('Human-readable name for this resource.'),
      'env?': type({ '[string]': 'string' }).describe(
        'Environment variables passed to the workstation container.',
      ),
      'etag?': type('string').describe(
        'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      ),
      'host?': type('string').describe(
        'Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `{port}-{host}`.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      ),
      'reconciling?': type('boolean').describe(
        'Output only. Indicates whether this resource is currently being updated to match its intended state.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'STATE_STARTING' | 'STATE_RUNNING' | 'STATE_STOPPING' | 'STATE_STOPPED'",
      ).describe('Output only. Current state of the workstation.'),
      'uid?': type('string').describe(
        'Output only. A system-assigned unique identified for this resource.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Time when this resource was most recently updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaNameOperations = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}/operations',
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

export const postV1betaNameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta/{name}:cancel',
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
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaNameStart = os
  .route({
    method: 'POST',
    path: '/v1beta/{name}:start',
    tags: ['projects'],
    description: 'Starts running a workstation so that users can connect to it.',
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
      'etag?': type('string').describe(
        'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
      ),
      'validateOnly?': type('boolean').describe(
        'If set, validate the request and preview the review, but do not actually apply it.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaNameStop = os
  .route({
    method: 'POST',
    path: '/v1beta/{name}:stop',
    tags: ['projects'],
    description: 'Stops running a workstation, reducing costs.',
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
      'etag?': type('string').describe(
        'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
      ),
      'validateOnly?': type('boolean').describe(
        'If set, validate the request and preview the review, but do not actually apply it.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentWorkstationClusters = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/workstationClusters',
    tags: ['projects'],
    description: 'Returns all workstation clusters in the specified location.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListWorkstationClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentWorkstationClusters = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/workstationClusters',
    tags: ['projects'],
    description: 'Creates a new workstation cluster.',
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'workstationClusterId?': type('string'),
      'annotations?': type({ '[string]': 'string' }).describe('Client-specified annotations.'),
      'conditions?': type(StatusSchema)
        .array()
        .describe('Output only. Status conditions describing the current resource state.'),
      'controlPlaneIp?': type('string').describe(
        'Output only. The private IP address of the control plane for this cluster. Workstation VMs need access to this IP address to work with the service, so please ensure your firewall rules allow egress from the Workstation VMs to this address.',
      ),
      'createTime?': type('string').describe('Output only. Time when this resource was created.'),
      'degraded?': type('boolean').describe(
        'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
      ),
      'deleteTime?': type('string').describe(
        'Output only. Time when this resource was soft-deleted.',
      ),
      'displayName?': type('string').describe('Human-readable name for this resource.'),
      'etag?': type('string').describe(
        'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      ),
      'name?': type('string').describe('Full name of this resource.'),
      'network?': type('string').describe(
        'Immutable. Name of the Compute Engine network in which instances associated with this cluster will be created.',
      ),
      'privateClusterConfig?': PrivateClusterConfigSchema,
      'reconciling?': type('boolean').describe(
        'Output only. Indicates whether this resource is currently being updated to match its intended state.',
      ),
      'subnetwork?': type('string').describe(
        'Immutable. Name of the Compute Engine subnetwork in which instances associated with this cluster will be created. Must be part of the subnetwork specified for this cluster.',
      ),
      'uid?': type('string').describe(
        'Output only. A system-assigned unique identified for this resource.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Time when this resource was most recently updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentWorkstationConfigs = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/workstationConfigs',
    tags: ['projects'],
    description: 'Returns all workstation configurations in the specified cluster.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListWorkstationConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentWorkstationConfigs = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/workstationConfigs',
    tags: ['projects'],
    description: 'Creates a new workstation configuration.',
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'workstationConfigId?': type('string'),
      'annotations?': type({ '[string]': 'string' }).describe('Client-specified annotations.'),
      'conditions?': type(StatusSchema)
        .array()
        .describe('Output only. Status conditions describing the current resource state.'),
      'container?': ContainerSchema,
      'createTime?': type('string').describe('Output only. Time when this resource was created.'),
      'degraded?': type('boolean').describe(
        'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
      ),
      'deleteTime?': type('string').describe(
        'Output only. Time when this resource was soft-deleted.',
      ),
      'displayName?': type('string').describe('Human-readable name for this resource.'),
      'enableAuditAgent?': type('boolean').describe(
        'Whether to enable linux auditd logging on the workstation. When enabled, a service account must also be specified that has logging.buckets.write permission on the project. Operating system audit logging is distinct from [Cloud Audit Logs](https://cloud.google.com/workstations/docs/audit-logging).',
      ),
      'encryptionKey?': CustomerEncryptionKeySchema,
      'etag?': type('string').describe(
        'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      ),
      'host?': HostSchema,
      'idleTimeout?': type('string').describe(
        "How long to wait before automatically stopping an instance that hasn't received any user traffic. A value of 0 indicates that this instance should never time out due to idleness. Defaults to 20 minutes.",
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      ),
      'name?': type('string').describe('Full name of this resource.'),
      'persistentDirectories?': type(PersistentDirectorySchema)
        .array()
        .describe('Directories to persist across workstation sessions.'),
      'reconciling?': type('boolean').describe(
        'Output only. Indicates whether this resource is currently being updated to match its intended state.',
      ),
      'runningTimeout?': type('string').describe(
        'How long to wait before automatically stopping a workstation after it started. A value of 0 indicates that workstations using this configuration should never time out. Must be greater than 0 and less than 24 hours if encryption_key is set. Defaults to 12 hours.',
      ),
      'uid?': type('string').describe(
        'Output only. A system-assigned unique identified for this resource.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Time when this resource was most recently updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentWorkstationConfigsListUsable = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/workstationConfigs:listUsable',
    tags: ['projects'],
    description:
      'Returns all workstation configurations in the specified cluster on which the caller has the "workstations.workstation.create" permission.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListUsableWorkstationConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentWorkstations = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/workstations',
    tags: ['projects'],
    description: 'Returns all Workstations using the specified config.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListWorkstationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentWorkstations = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/workstations',
    tags: ['projects'],
    description: 'Creates a new workstation.',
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
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'workstationId?': type('string'),
      'annotations?': type({ '[string]': 'string' }).describe('Client-specified annotations.'),
      'createTime?': type('string').describe('Output only. Time when this resource was created.'),
      'deleteTime?': type('string').describe(
        'Output only. Time when this resource was soft-deleted.',
      ),
      'displayName?': type('string').describe('Human-readable name for this resource.'),
      'env?': type({ '[string]': 'string' }).describe(
        'Environment variables passed to the workstation container.',
      ),
      'etag?': type('string').describe(
        'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
      ),
      'host?': type('string').describe(
        'Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `{port}-{host}`.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
      ),
      'name?': type('string').describe('Full name of this resource.'),
      'reconciling?': type('boolean').describe(
        'Output only. Indicates whether this resource is currently being updated to match its intended state.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'STATE_STARTING' | 'STATE_RUNNING' | 'STATE_STOPPING' | 'STATE_STOPPED'",
      ).describe('Output only. Current state of the workstation.'),
      'uid?': type('string').describe(
        'Output only. A system-assigned unique identified for this resource.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Time when this resource was most recently updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentWorkstationsListUsable = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/workstations:listUsable',
    tags: ['projects'],
    description:
      'Returns all Workstations using the specified config on which the caller has the "workstations.workstations.use" permission.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListUsableWorkstationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1beta/{resource}:getIamPolicy',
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
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta/{resource}:setIamPolicy',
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
      'policy?': PolicySchema,
      'updateMask?': type('string').describe(
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      ),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1beta/{resource}:testIamPermissions',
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
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaWorkstationGenerateAccessToken = os
  .route({
    method: 'POST',
    path: '/v1beta/{workstation}:generateAccessToken',
    tags: ['projects'],
    description:
      'Returns a short-lived credential that can be used to send authenticated and authorized traffic to a workstation.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      workstation: type('string'),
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
      'expireTime?': type('string').describe(
        "Desired expiration time of the access token. This value must be at most 24 hours in the future. If a value is not specified, the token's expiration time will be set to a default value of 1 hour in the future.",
      ),
      'ttl?': type('string').describe(
        "Desired lifetime duration of the access token. This value must be at most 24 hours. If a value is not specified, the token's lifetime will be set to a default value of 1 hour.",
      ),
    }),
  )
  .output(GenerateAccessTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
