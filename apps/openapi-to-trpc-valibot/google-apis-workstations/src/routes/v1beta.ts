import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(WorkstationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        etag: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        allowMissing: v.optional(v.boolean()),
        updateMask: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        annotations: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Client-specified annotations.')),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was soft-deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Human-readable name for this resource.')),
        ),
        env: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Environment variables passed to the workstation container.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `{port}-{host}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
            ),
          ),
        ),
        reconciling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates whether this resource is currently being updated to match its intended state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'STATE_STARTING',
              'STATE_RUNNING',
              'STATE_STOPPING',
              'STATE_STOPPED',
            ]),
            v.description('Output only. Current state of the workstation.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A system-assigned unique identified for this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was most recently updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaNameOperations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStart: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
            ),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, validate the request and preview the review, but do not actually apply it.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaNameStop: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If set, the request will be rejected if the latest version of the workstation on the server does not have this etag.',
            ),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, validate the request and preview the review, but do not actually apply it.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstationClusters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListWorkstationClustersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentWorkstationClusters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        validateOnly: v.optional(v.boolean()),
        workstationClusterId: v.optional(v.string()),
        annotations: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Client-specified annotations.')),
        ),
        conditions: v.optional(
          v.pipe(
            v.array(StatusSchema),
            v.description('Output only. Status conditions describing the current resource state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        controlPlaneIp: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The private IP address of the control plane for this cluster. Workstation VMs need access to this IP address to work with the service, so please ensure your firewall rules allow egress from the Workstation VMs to this address.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        degraded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was soft-deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Human-readable name for this resource.')),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Full name of this resource.'))),
        network: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Name of the Compute Engine network in which instances associated with this cluster will be created.',
            ),
          ),
        ),
        privateClusterConfig: v.optional(
          v.pipe(PrivateClusterConfigSchema, v.description('Configuration for private cluster.')),
        ),
        reconciling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates whether this resource is currently being updated to match its intended state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        subnetwork: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Name of the Compute Engine subnetwork in which instances associated with this cluster will be created. Must be part of the subnetwork specified for this cluster.',
            ),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A system-assigned unique identified for this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was most recently updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstationConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListWorkstationConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentWorkstationConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        validateOnly: v.optional(v.boolean()),
        workstationConfigId: v.optional(v.string()),
        annotations: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Client-specified annotations.')),
        ),
        conditions: v.optional(
          v.pipe(
            v.array(StatusSchema),
            v.description('Output only. Status conditions describing the current resource state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        container: v.optional(
          v.pipe(
            ContainerSchema,
            v.description(
              'Container that will be run for each workstation using this configuration when that workstation is started.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        degraded: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether this resource is in degraded mode, in which case it may require user action to restore full functionality. Details can be found in the `conditions` field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was soft-deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Human-readable name for this resource.')),
        ),
        enableAuditAgent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to enable linux auditd logging on the workstation. When enabled, a service account must also be specified that has logging.buckets.write permission on the project. Operating system audit logging is distinct from [Cloud Audit Logs](https://cloud.google.com/workstations/docs/audit-logging).',
            ),
          ),
        ),
        encryptionKey: v.optional(
          v.pipe(
            CustomerEncryptionKeySchema,
            v.description(
              'Immutable. Encrypts resources of this workstation configuration using a customer-managed encryption key. If specified, the boot disk of the Compute Engine instance and the persistent disk are encrypted using this encryption key. If this field is not set, the disks are encrypted using a generated key. Customer-managed encryption keys do not protect disk metadata. If the customer-managed encryption key is rotated, when the workstation instance is stopped, the system attempts to recreate the persistent disk with the new version of the key. Be sure to keep older versions of the key until the persistent disk is recreated. Otherwise, data on the persistent disk will be lost. If the encryption key is revoked, the workstation session will automatically be stopped within 7 hours. Immutable after workstation config is created.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        host: v.optional(v.pipe(HostSchema, v.description('Runtime host for the workstation.'))),
        idleTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "How long to wait before automatically stopping an instance that hasn't received any user traffic. A value of 0 indicates that this instance should never time out due to idleness. Defaults to 20 minutes.",
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Full name of this resource.'))),
        persistentDirectories: v.optional(
          v.pipe(
            v.array(PersistentDirectorySchema),
            v.description('Directories to persist across workstation sessions.'),
          ),
        ),
        reconciling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates whether this resource is currently being updated to match its intended state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        runningTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'How long to wait before automatically stopping a workstation after it started. A value of 0 indicates that workstations using this configuration should never time out. Must be greater than 0 and less than 24 hours if encryption_key is set. Defaults to 12 hours.',
            ),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A system-assigned unique identified for this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was most recently updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstationConfigsListUsable: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListUsableWorkstationConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListWorkstationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentWorkstations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        validateOnly: v.optional(v.boolean()),
        workstationId: v.optional(v.string()),
        annotations: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Client-specified annotations.')),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was soft-deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Human-readable name for this resource.')),
        ),
        env: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Environment variables passed to the workstation container.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Checksum computed by the server. May be sent on update and delete requests to ensure that the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Host to which clients can send HTTPS traffic that will be received by the workstation. Authorized traffic will be received to the workstation as HTTP on port 80. To send traffic to a different port, clients may prefix the host with the destination port in the format `{port}-{host}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Client-specified labels that are applied to the resource and that are also propagated to the underlying Compute Engine resources.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Full name of this resource.'))),
        reconciling: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates whether this resource is currently being updated to match its intended state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'STATE_STARTING',
              'STATE_RUNNING',
              'STATE_STOPPING',
              'STATE_STOPPED',
            ]),
            v.description('Output only. Current state of the workstation.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A system-assigned unique identified for this resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when this resource was most recently updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaParentWorkstationsListUsable: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListUsableWorkstationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaResourceGetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        'options.requestedPolicyVersion': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaResourceSetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaResourceTestIamPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaWorkstationGenerateAccessToken: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        workstation: v.string(),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Desired expiration time of the access token. This value must be at most 24 hours in the future. If a value is not specified, the token's expiration time will be set to a default value of 1 hour in the future.",
            ),
          ),
        ),
        ttl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Desired lifetime duration of the access token. This value must be at most 24 hours. If a value is not specified, the token's lifetime will be set to a default value of 1 hour.",
            ),
          ),
        ),
      }),
    )
    .output(GenerateAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
