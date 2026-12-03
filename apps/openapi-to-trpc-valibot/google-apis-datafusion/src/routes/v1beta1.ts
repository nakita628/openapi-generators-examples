import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceleratorSchema,
  CryptoKeyConfigSchema,
  DnsPeeringSchema,
  EmptySchema,
  EventPublishConfigSchema,
  ListAvailableVersionsResponseSchema,
  ListDnsPeeringsResponseSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListNamespacesResponseSchema,
  ListOperationsResponseSchema,
  NetworkConfigSchema,
  OperationSchema,
  PolicySchema,
  RemoveIamPolicyResponseSchema,
  TestIamPermissionsResponseSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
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
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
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
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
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
        updateMask: v.optional(v.string()),
        accelerators: v.optional(
          v.pipe(
            v.array(AcceleratorSchema),
            v.description('Output only. List of accelerators enabled for this CDF instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        apiEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Endpoint on which the REST APIs is accessible.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        availableVersion: v.optional(
          v.pipe(
            v.array(VersionSchema),
            v.description(
              'Output only. Available versions that the instance can be upgraded to using UpdateInstanceRequest.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the instance was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        cryptoKeyConfig: v.optional(
          v.pipe(
            CryptoKeyConfigSchema,
            v.description(
              'The crypto key configuration. This field is used by the Customer-Managed Encryption Keys (CMEK) feature.',
            ),
          ),
        ),
        dataprocServiceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "User-managed service account to set on Dataproc when Cloud Data Fusion creates Dataproc to run data processing pipelines. This allows users to have fine-grained access control on Dataproc's accesses to cloud resources.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of this instance.')),
        ),
        disabledReason: v.optional(
          v.pipe(
            v.array(v.picklist(['DISABLED_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE'])),
            v.description(
              'Output only. If the instance state is DISABLED, the reason for disabling the instance.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name for an instance.'))),
        enableRbac: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Option to enable granular role-based access control.'),
          ),
        ),
        enableStackdriverLogging: v.optional(
          v.pipe(v.boolean(), v.description('Option to enable Stackdriver Logging.')),
        ),
        enableStackdriverMonitoring: v.optional(
          v.pipe(v.boolean(), v.description('Option to enable Stackdriver Monitoring.')),
        ),
        enableZoneSeparation: v.optional(
          v.pipe(v.boolean(), v.description('Option to enable zone separation.')),
        ),
        eventPublishConfig: v.optional(
          v.pipe(
            EventPublishConfigSchema,
            v.description('Option to enable and pass metadata for event publishing.'),
          ),
        ),
        gcsBucket: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Cloud Storage bucket generated by Data Fusion in the customer project.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "The resource labels for instance to use to annotate any related underlying resources such as Compute Engine VMs. The character '=' is not allowed to be used within the labels.",
            ),
          ),
        ),
        networkConfig: v.optional(
          v.pipe(
            NetworkConfigSchema,
            v.description(
              'Network configuration options. These are required when a private Data Fusion instance is to be created.',
            ),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Map of additional options used to configure the behavior of Data Fusion instance.',
            ),
          ),
        ),
        p4ServiceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. P4 service account for the customer project.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        privateInstance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether the Data Fusion instance should be private. If set to true, all Data Fusion nodes will have private IP addresses and will not be able to access the public internet.',
            ),
          ),
        ),
        serviceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Deprecated. Use tenant_project_id instead to extract the tenant project ID.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        serviceEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Endpoint on which the Data Fusion UI is accessible.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'CREATING',
              'RUNNING',
              'FAILED',
              'DELETING',
              'UPGRADING',
              'RESTARTING',
              'UPDATING',
              'AUTO_UPDATING',
              'AUTO_UPGRADING',
              'DISABLED',
            ]),
            v.description('Output only. The current state of this Data Fusion instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Additional information about the current state of this Data Fusion instance if available.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tenantProjectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the tenant project.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'BASIC', 'ENTERPRISE', 'DEVELOPER']),
            v.description('Required. Instance type.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the instance was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Current version of Data Fusion.'))),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the zone in which the Data Fusion instance will be created. Only DEVELOPER instances use this field.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameLocations: t.procedure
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
        includeUnrevealedLocations: v.optional(v.boolean()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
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
  postV1beta1NameCancel: t.procedure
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
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameRestart: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameUpgrade: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentDnsPeerings: t.procedure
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
    .output(ListDnsPeeringsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentDnsPeerings: t.procedure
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
        dnsPeeringId: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Optional description of the dns zone.')),
        ),
        domain: v.optional(
          v.pipe(v.string(), v.description('Required. The dns name suffix of the zone.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The resource name of the dns peering zone. Format: projects/{project}/locations/{location}/instances/{instance}/dnsPeerings/{dns_peering}',
            ),
          ),
        ),
        targetNetwork: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. Optional target network to which dns peering should happen.'),
          ),
        ),
        targetProject: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. Optional target project to which dns peering should happen.'),
          ),
        ),
      }),
    )
    .output(DnsPeeringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentInstances: t.procedure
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
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentInstances: t.procedure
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
        instanceId: v.optional(v.string()),
        accelerators: v.optional(
          v.pipe(
            v.array(AcceleratorSchema),
            v.description('Output only. List of accelerators enabled for this CDF instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        apiEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Endpoint on which the REST APIs is accessible.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        availableVersion: v.optional(
          v.pipe(
            v.array(VersionSchema),
            v.description(
              'Output only. Available versions that the instance can be upgraded to using UpdateInstanceRequest.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the instance was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        cryptoKeyConfig: v.optional(
          v.pipe(
            CryptoKeyConfigSchema,
            v.description(
              'The crypto key configuration. This field is used by the Customer-Managed Encryption Keys (CMEK) feature.',
            ),
          ),
        ),
        dataprocServiceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "User-managed service account to set on Dataproc when Cloud Data Fusion creates Dataproc to run data processing pipelines. This allows users to have fine-grained access control on Dataproc's accesses to cloud resources.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of this instance.')),
        ),
        disabledReason: v.optional(
          v.pipe(
            v.array(v.picklist(['DISABLED_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE'])),
            v.description(
              'Output only. If the instance state is DISABLED, the reason for disabling the instance.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Display name for an instance.'))),
        enableRbac: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Option to enable granular role-based access control.'),
          ),
        ),
        enableStackdriverLogging: v.optional(
          v.pipe(v.boolean(), v.description('Option to enable Stackdriver Logging.')),
        ),
        enableStackdriverMonitoring: v.optional(
          v.pipe(v.boolean(), v.description('Option to enable Stackdriver Monitoring.')),
        ),
        enableZoneSeparation: v.optional(
          v.pipe(v.boolean(), v.description('Option to enable zone separation.')),
        ),
        eventPublishConfig: v.optional(
          v.pipe(
            EventPublishConfigSchema,
            v.description('Option to enable and pass metadata for event publishing.'),
          ),
        ),
        gcsBucket: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Cloud Storage bucket generated by Data Fusion in the customer project.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              "The resource labels for instance to use to annotate any related underlying resources such as Compute Engine VMs. The character '=' is not allowed to be used within the labels.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The name of this instance is in the form of projects/{project}/locations/{location}/instances/{instance}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        networkConfig: v.optional(
          v.pipe(
            NetworkConfigSchema,
            v.description(
              'Network configuration options. These are required when a private Data Fusion instance is to be created.',
            ),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Map of additional options used to configure the behavior of Data Fusion instance.',
            ),
          ),
        ),
        p4ServiceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. P4 service account for the customer project.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        privateInstance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether the Data Fusion instance should be private. If set to true, all Data Fusion nodes will have private IP addresses and will not be able to access the public internet.',
            ),
          ),
        ),
        serviceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Deprecated. Use tenant_project_id instead to extract the tenant project ID.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        serviceEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Endpoint on which the Data Fusion UI is accessible.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'CREATING',
              'RUNNING',
              'FAILED',
              'DELETING',
              'UPGRADING',
              'RESTARTING',
              'UPDATING',
              'AUTO_UPDATING',
              'AUTO_UPGRADING',
              'DISABLED',
            ]),
            v.description('Output only. The current state of this Data Fusion instance.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Additional information about the current state of this Data Fusion instance if available.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tenantProjectId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the tenant project.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'BASIC', 'ENTERPRISE', 'DEVELOPER']),
            v.description('Required. Instance type.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the instance was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        version: v.optional(v.pipe(v.string(), v.description('Current version of Data Fusion.'))),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the zone in which the Data Fusion instance will be created. Only DEVELOPER instances use this field.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentNamespaces: t.procedure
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
        view: v.optional(
          v.picklist(['NAMESPACE_VIEW_UNSPECIFIED', 'NAMESPACE_VIEW_BASIC', 'NAMESPACE_VIEW_FULL']),
        ),
      }),
    )
    .output(ListNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentVersions: t.procedure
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
        latestPatchOnly: v.optional(v.boolean()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAvailableVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceGetIamPolicy: t.procedure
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
  postV1beta1ResourceRemoveIamPolicy: t.procedure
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
      }),
    )
    .output(RemoveIamPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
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
  postV1beta1ResourceTestIamPermissions: t.procedure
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
})
