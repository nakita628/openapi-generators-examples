import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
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
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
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
        updateMask: z.string().exactOptional(),
        accelerators: z
          .array(AcceleratorSchema)
          .meta({
            description: 'Output only. List of accelerators enabled for this CDF instance.',
            readOnly: true,
          })
          .exactOptional(),
        apiEndpoint: z
          .string()
          .meta({
            description: 'Output only. Endpoint on which the REST APIs is accessible.',
            readOnly: true,
          })
          .exactOptional(),
        availableVersion: z
          .array(VersionSchema)
          .meta({
            description:
              'Output only. Available versions that the instance can be upgraded to using UpdateInstanceRequest.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
          .exactOptional(),
        cryptoKeyConfig: CryptoKeyConfigSchema.meta({
          description:
            'The crypto key configuration. This field is used by the Customer-Managed Encryption Keys (CMEK) feature.',
        }).exactOptional(),
        dataprocServiceAccount: z
          .string()
          .meta({
            description:
              "User-managed service account to set on Dataproc when Cloud Data Fusion creates Dataproc to run data processing pipelines. This allows users to have fine-grained access control on Dataproc's accesses to cloud resources.",
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of this instance.' })
          .exactOptional(),
        disabledReason: z
          .array(z.enum(['DISABLED_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE']))
          .meta({
            description:
              'Output only. If the instance state is DISABLED, the reason for disabling the instance.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Display name for an instance.' })
          .exactOptional(),
        enableRbac: z
          .boolean()
          .meta({ description: 'Option to enable granular role-based access control.' })
          .exactOptional(),
        enableStackdriverLogging: z
          .boolean()
          .meta({ description: 'Option to enable Stackdriver Logging.' })
          .exactOptional(),
        enableStackdriverMonitoring: z
          .boolean()
          .meta({ description: 'Option to enable Stackdriver Monitoring.' })
          .exactOptional(),
        enableZoneSeparation: z
          .boolean()
          .meta({ description: 'Option to enable zone separation.' })
          .exactOptional(),
        eventPublishConfig: EventPublishConfigSchema.meta({
          description: 'Option to enable and pass metadata for event publishing.',
        }).exactOptional(),
        gcsBucket: z
          .string()
          .meta({
            description:
              'Output only. Cloud Storage bucket generated by Data Fusion in the customer project.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The resource labels for instance to use to annotate any related underlying resources such as Compute Engine VMs. The character '=' is not allowed to be used within the labels.",
          })
          .exactOptional(),
        networkConfig: NetworkConfigSchema.meta({
          description:
            'Network configuration options. These are required when a private Data Fusion instance is to be created.',
        }).exactOptional(),
        options: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Map of additional options used to configure the behavior of Data Fusion instance.',
          })
          .exactOptional(),
        p4ServiceAccount: z
          .string()
          .meta({
            description: 'Output only. P4 service account for the customer project.',
            readOnly: true,
          })
          .exactOptional(),
        privateInstance: z
          .boolean()
          .meta({
            description:
              'Specifies whether the Data Fusion instance should be private. If set to true, all Data Fusion nodes will have private IP addresses and will not be able to access the public internet.',
          })
          .exactOptional(),
        serviceAccount: z
          .string()
          .meta({
            description:
              'Output only. Deprecated. Use tenant_project_id instead to extract the tenant project ID.',
            readOnly: true,
          })
          .exactOptional(),
        serviceEndpoint: z
          .string()
          .meta({
            description: 'Output only. Endpoint on which the Data Fusion UI is accessible.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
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
          ])
          .meta({
            description: 'Output only. The current state of this Data Fusion instance.',
            readOnly: true,
          })
          .exactOptional(),
        stateMessage: z
          .string()
          .meta({
            description:
              'Output only. Additional information about the current state of this Data Fusion instance if available.',
            readOnly: true,
          })
          .exactOptional(),
        tenantProjectId: z
          .string()
          .meta({ description: 'Output only. The name of the tenant project.', readOnly: true })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'BASIC', 'ENTERPRISE', 'DEVELOPER'])
          .meta({ description: 'Required. Instance type.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time the instance was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'Current version of Data Fusion.' })
          .exactOptional(),
        zone: z
          .string()
          .meta({
            description:
              'Name of the zone in which the Data Fusion instance will be created. Only DEVELOPER instances use this field.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameLocations: t.procedure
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
        includeUnrevealedLocations: z.boolean().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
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
  postV1beta1NameCancel: t.procedure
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
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameRestart: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameUpgrade: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentDnsPeerings: t.procedure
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
    .output(ListDnsPeeringsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentDnsPeerings: t.procedure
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
        dnsPeeringId: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. Optional description of the dns zone.' })
          .exactOptional(),
        domain: z
          .string()
          .meta({ description: 'Required. The dns name suffix of the zone.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. The resource name of the dns peering zone. Format: projects/{project}/locations/{location}/instances/{instance}/dnsPeerings/{dns_peering}',
          })
          .exactOptional(),
        targetNetwork: z
          .string()
          .meta({
            description: 'Optional. Optional target network to which dns peering should happen.',
          })
          .exactOptional(),
        targetProject: z
          .string()
          .meta({
            description: 'Optional. Optional target project to which dns peering should happen.',
          })
          .exactOptional(),
      }),
    )
    .output(DnsPeeringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentInstances: t.procedure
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentInstances: t.procedure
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
        instanceId: z.string().exactOptional(),
        accelerators: z
          .array(AcceleratorSchema)
          .meta({
            description: 'Output only. List of accelerators enabled for this CDF instance.',
            readOnly: true,
          })
          .exactOptional(),
        apiEndpoint: z
          .string()
          .meta({
            description: 'Output only. Endpoint on which the REST APIs is accessible.',
            readOnly: true,
          })
          .exactOptional(),
        availableVersion: z
          .array(VersionSchema)
          .meta({
            description:
              'Output only. Available versions that the instance can be upgraded to using UpdateInstanceRequest.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time the instance was created.', readOnly: true })
          .exactOptional(),
        cryptoKeyConfig: CryptoKeyConfigSchema.meta({
          description:
            'The crypto key configuration. This field is used by the Customer-Managed Encryption Keys (CMEK) feature.',
        }).exactOptional(),
        dataprocServiceAccount: z
          .string()
          .meta({
            description:
              "User-managed service account to set on Dataproc when Cloud Data Fusion creates Dataproc to run data processing pipelines. This allows users to have fine-grained access control on Dataproc's accesses to cloud resources.",
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of this instance.' })
          .exactOptional(),
        disabledReason: z
          .array(z.enum(['DISABLED_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE']))
          .meta({
            description:
              'Output only. If the instance state is DISABLED, the reason for disabling the instance.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Display name for an instance.' })
          .exactOptional(),
        enableRbac: z
          .boolean()
          .meta({ description: 'Option to enable granular role-based access control.' })
          .exactOptional(),
        enableStackdriverLogging: z
          .boolean()
          .meta({ description: 'Option to enable Stackdriver Logging.' })
          .exactOptional(),
        enableStackdriverMonitoring: z
          .boolean()
          .meta({ description: 'Option to enable Stackdriver Monitoring.' })
          .exactOptional(),
        enableZoneSeparation: z
          .boolean()
          .meta({ description: 'Option to enable zone separation.' })
          .exactOptional(),
        eventPublishConfig: EventPublishConfigSchema.meta({
          description: 'Option to enable and pass metadata for event publishing.',
        }).exactOptional(),
        gcsBucket: z
          .string()
          .meta({
            description:
              'Output only. Cloud Storage bucket generated by Data Fusion in the customer project.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The resource labels for instance to use to annotate any related underlying resources such as Compute Engine VMs. The character '=' is not allowed to be used within the labels.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The name of this instance is in the form of projects/{project}/locations/{location}/instances/{instance}.',
            readOnly: true,
          })
          .exactOptional(),
        networkConfig: NetworkConfigSchema.meta({
          description:
            'Network configuration options. These are required when a private Data Fusion instance is to be created.',
        }).exactOptional(),
        options: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Map of additional options used to configure the behavior of Data Fusion instance.',
          })
          .exactOptional(),
        p4ServiceAccount: z
          .string()
          .meta({
            description: 'Output only. P4 service account for the customer project.',
            readOnly: true,
          })
          .exactOptional(),
        privateInstance: z
          .boolean()
          .meta({
            description:
              'Specifies whether the Data Fusion instance should be private. If set to true, all Data Fusion nodes will have private IP addresses and will not be able to access the public internet.',
          })
          .exactOptional(),
        serviceAccount: z
          .string()
          .meta({
            description:
              'Output only. Deprecated. Use tenant_project_id instead to extract the tenant project ID.',
            readOnly: true,
          })
          .exactOptional(),
        serviceEndpoint: z
          .string()
          .meta({
            description: 'Output only. Endpoint on which the Data Fusion UI is accessible.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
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
          ])
          .meta({
            description: 'Output only. The current state of this Data Fusion instance.',
            readOnly: true,
          })
          .exactOptional(),
        stateMessage: z
          .string()
          .meta({
            description:
              'Output only. Additional information about the current state of this Data Fusion instance if available.',
            readOnly: true,
          })
          .exactOptional(),
        tenantProjectId: z
          .string()
          .meta({ description: 'Output only. The name of the tenant project.', readOnly: true })
          .exactOptional(),
        type: z
          .enum(['TYPE_UNSPECIFIED', 'BASIC', 'ENTERPRISE', 'DEVELOPER'])
          .meta({ description: 'Required. Instance type.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time the instance was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'Current version of Data Fusion.' })
          .exactOptional(),
        zone: z
          .string()
          .meta({
            description:
              'Name of the zone in which the Data Fusion instance will be created. Only DEVELOPER instances use this field.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentNamespaces: t.procedure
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
        view: z
          .enum(['NAMESPACE_VIEW_UNSPECIFIED', 'NAMESPACE_VIEW_BASIC', 'NAMESPACE_VIEW_FULL'])
          .exactOptional(),
      }),
    )
    .output(ListNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentVersions: t.procedure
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
        latestPatchOnly: z.boolean().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAvailableVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceGetIamPolicy: t.procedure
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
  postV1beta1ResourceRemoveIamPolicy: t.procedure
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
      }),
    )
    .output(RemoveIamPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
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
  postV1beta1ResourceTestIamPermissions: t.procedure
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
})
