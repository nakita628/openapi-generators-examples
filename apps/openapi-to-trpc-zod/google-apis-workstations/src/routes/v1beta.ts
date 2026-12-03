import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(WorkstationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        etag: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        allowMissing: z.boolean().exactOptional(),
        updateMask: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaNameOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStop: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstationClusters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListWorkstationClustersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentWorkstationClusters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        validateOnly: z.boolean().exactOptional(),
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
        privateClusterConfig: PrivateClusterConfigSchema.meta({
          description: 'Configuration for private cluster.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstationConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListWorkstationConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentWorkstationConfigs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        validateOnly: z.boolean().exactOptional(),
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
        container: ContainerSchema.meta({
          description:
            'Container that will be run for each workstation using this configuration when that workstation is started.',
        }).exactOptional(),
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
        encryptionKey: CustomerEncryptionKeySchema.meta({
          description:
            'Immutable. Encrypts resources of this workstation configuration using a customer-managed encryption key. If specified, the boot disk of the Compute Engine instance and the persistent disk are encrypted using this encryption key. If this field is not set, the disks are encrypted using a generated key. Customer-managed encryption keys do not protect disk metadata. If the customer-managed encryption key is rotated, when the workstation instance is stopped, the system attempts to recreate the persistent disk with the new version of the key. Be sure to keep older versions of the key until the persistent disk is recreated. Otherwise, data on the persistent disk will be lost. If the encryption key is revoked, the workstation session will automatically be stopped within 7 hours. Immutable after workstation config is created.',
        }).exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        host: HostSchema.meta({ description: 'Runtime host for the workstation.' }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstationConfigsListUsable: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListUsableWorkstationConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListWorkstationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentWorkstations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        validateOnly: z.boolean().exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstationsListUsable: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListUsableWorkstationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaResourceGetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        'options.requestedPolicyVersion': z.int().exactOptional(),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaResourceSetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        policy: PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaResourceTestIamPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaWorkstationGenerateAccessToken: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        workstation: z.string(),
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
    .output(GenerateAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
