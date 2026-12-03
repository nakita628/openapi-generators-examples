import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getV1betaName: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Returns the requested workstation.',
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
    .output(WorkstationSchema),
  deleteV1betaName: oc
    .route({
      method: 'DELETE',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Deletes the specified workstation.',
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
        etag: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1betaName: oc
    .route({
      method: 'PATCH',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Updates an existing workstation.',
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
        allowMissing: z.stringbool().exactOptional(),
        updateMask: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({ description: 'Client-specified annotations.' })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was soft-deleted.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Human-readable name for this resource.' })
          .exactOptional(),
        env: z
          .record(z.string(), z.string())
          .meta({ description: 'Environment variables passed to the workstation container.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        host: z
          .string()
          .meta({
            description:
              'Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `{port}-{host}`.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
          })
          .exactOptional(),
        reconciling: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates whether this resource is currently being updated to match its intended state.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'STATE_STARTING',
            'STATE_RUNNING',
            'STATE_STOPPING',
            'STATE_STOPPED',
          ])
          .meta({ description: 'Output only. Current state of the workstation.', readOnly: true })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'Output only. A system-assigned unique identified for this resource.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was most recently updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaNameOperations: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}/operations',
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
  postV1betaNameCancel: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:cancel',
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
    .output(GoogleProtobufEmptySchema),
  postV1betaNameStart: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:start',
      tags: ['projects'],
      description: 'Starts running a workstation so that users can connect to it.',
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
        etag: z
          .string()
          .meta({
            description:
              'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
          })
          .exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description:
              'If set, validate the request and preview the review, but do not actually apply it.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1betaNameStop: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:stop',
      tags: ['projects'],
      description: 'Stops running a workstation, reducing costs.',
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
        etag: z
          .string()
          .meta({
            description:
              'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
          })
          .exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description:
              'If set, validate the request and preview the review, but do not actually apply it.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentWorkstationClusters: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/workstationClusters',
      tags: ['projects'],
      description: 'Returns all workstation clusters in the specified location.',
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
    .output(ListWorkstationClustersResponseSchema),
  postV1betaParentWorkstationClusters: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/workstationClusters',
      tags: ['projects'],
      description: 'Creates a new workstation cluster.',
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
        validateOnly: z.stringbool().exactOptional(),
        workstationClusterId: z.string().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({ description: 'Client-specified annotations.' })
          .exactOptional(),
        conditions: z
          .array(StatusSchema)
          .meta({
            description: 'Output only. Status conditions describing the current resource state.',
            readOnly: true,
          })
          .exactOptional(),
        controlPlaneIp: z
          .string()
          .meta({
            description:
              'Output only. The private IP address of the control plane for this cluster. Workstation VMs need access to this IP address to work with the service, so please ensure your firewall rules allow egress from the Workstation VMs to this address.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        degraded: z
          .boolean()
          .meta({
            description:
              'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was soft-deleted.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Human-readable name for this resource.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Full name of this resource.' }).exactOptional(),
        network: z
          .string()
          .meta({
            description:
              'Immutable. Name of the Compute Engine network in which instances associated with this cluster will be created.',
          })
          .exactOptional(),
        privateClusterConfig: PrivateClusterConfigSchema.exactOptional(),
        reconciling: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates whether this resource is currently being updated to match its intended state.',
            readOnly: true,
          })
          .exactOptional(),
        subnetwork: z
          .string()
          .meta({
            description:
              'Immutable. Name of the Compute Engine subnetwork in which instances associated with this cluster will be created. Must be part of the subnetwork specified for this cluster.',
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'Output only. A system-assigned unique identified for this resource.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was most recently updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentWorkstationConfigs: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/workstationConfigs',
      tags: ['projects'],
      description: 'Returns all workstation configurations in the specified cluster.',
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
    .output(ListWorkstationConfigsResponseSchema),
  postV1betaParentWorkstationConfigs: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/workstationConfigs',
      tags: ['projects'],
      description: 'Creates a new workstation configuration.',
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
        validateOnly: z.stringbool().exactOptional(),
        workstationConfigId: z.string().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({ description: 'Client-specified annotations.' })
          .exactOptional(),
        conditions: z
          .array(StatusSchema)
          .meta({
            description: 'Output only. Status conditions describing the current resource state.',
            readOnly: true,
          })
          .exactOptional(),
        container: ContainerSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        degraded: z
          .boolean()
          .meta({
            description:
              'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was soft-deleted.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Human-readable name for this resource.' })
          .exactOptional(),
        enableAuditAgent: z
          .boolean()
          .meta({
            description:
              'Whether to enable linux auditd logging on the workstation. When enabled, a service account must also be specified that has logging.buckets.write permission on the project. Operating system audit logging is distinct from [Cloud Audit Logs](https://cloud.google.com/workstations/docs/audit-logging).',
          })
          .exactOptional(),
        encryptionKey: CustomerEncryptionKeySchema.exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        host: HostSchema.exactOptional(),
        idleTimeout: z
          .string()
          .meta({
            description:
              "How long to wait before automatically stopping an instance that hasn't received any user traffic. A value of 0 indicates that this instance should never time out due to idleness. Defaults to 20 minutes.",
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Full name of this resource.' }).exactOptional(),
        persistentDirectories: z
          .array(PersistentDirectorySchema)
          .meta({ description: 'Directories to persist across workstation sessions.' })
          .exactOptional(),
        reconciling: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates whether this resource is currently being updated to match its intended state.',
            readOnly: true,
          })
          .exactOptional(),
        runningTimeout: z
          .string()
          .meta({
            description:
              'How long to wait before automatically stopping a workstation after it started. A value of 0 indicates that workstations using this configuration should never time out. Must be greater than 0 and less than 24 hours if encryption_key is set. Defaults to 12 hours.',
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'Output only. A system-assigned unique identified for this resource.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was most recently updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentWorkstationConfigsListUsable: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/workstationConfigs:listUsable',
      tags: ['projects'],
      description:
        'Returns all workstation configurations in the specified cluster on which the caller has the "workstations.workstation.create" permission.',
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
    .output(ListUsableWorkstationConfigsResponseSchema),
  getV1betaParentWorkstations: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/workstations',
      tags: ['projects'],
      description: 'Returns all Workstations using the specified config.',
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
    .output(ListWorkstationsResponseSchema),
  postV1betaParentWorkstations: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/workstations',
      tags: ['projects'],
      description: 'Creates a new workstation.',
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
        validateOnly: z.stringbool().exactOptional(),
        workstationId: z.string().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({ description: 'Client-specified annotations.' })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was created.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was soft-deleted.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Human-readable name for this resource.' })
          .exactOptional(),
        env: z
          .record(z.string(), z.string())
          .meta({ description: 'Environment variables passed to the workstation container.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        host: z
          .string()
          .meta({
            description:
              'Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `{port}-{host}`.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Full name of this resource.' }).exactOptional(),
        reconciling: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates whether this resource is currently being updated to match its intended state.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'STATE_STARTING',
            'STATE_RUNNING',
            'STATE_STOPPING',
            'STATE_STOPPED',
          ])
          .meta({ description: 'Output only. Current state of the workstation.', readOnly: true })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'Output only. A system-assigned unique identified for this resource.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when this resource was most recently updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentWorkstationsListUsable: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/workstations:listUsable',
      tags: ['projects'],
      description:
        'Returns all Workstations using the specified config on which the caller has the "workstations.workstations.use" permission.',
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
    .output(ListUsableWorkstationsResponseSchema),
  getV1betaResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1beta/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        'options.requestedPolicyVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(PolicySchema),
  postV1betaResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        policy: PolicySchema.exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema),
  postV1betaResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1beta/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
  postV1betaWorkstationGenerateAccessToken: oc
    .route({
      method: 'POST',
      path: '/v1beta/{workstation}:generateAccessToken',
      tags: ['projects'],
      description:
        'Returns a short-lived credential that can be used to send authenticated and authorized traffic to a workstation.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        workstation: z.string(),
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
        expireTime: z
          .string()
          .meta({
            description:
              "Desired expiration time of the access token. This value must be at most 24 hours in the future. If a value is not specified, the token's expiration time will be set to a default value of 1 hour in the future.",
          })
          .exactOptional(),
        ttl: z
          .string()
          .meta({
            description:
              "Desired lifetime duration of the access token. This value must be at most 24 hours. If a value is not specified, the token's lifetime will be set to a default value of 1 hour.",
          })
          .exactOptional(),
      }),
    )
    .output(GenerateAccessTokenResponseSchema),
}
