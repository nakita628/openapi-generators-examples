import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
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
  patchV1beta1Name: t.procedure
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
          updateMask: Schema.optionalKey(Schema.String),
          accelerators: Schema.optionalKey(
            Schema.Array(AcceleratorSchema).annotate({
              description: 'Output only. List of accelerators enabled for this CDF instance.',
              readOnly: true,
            }),
          ),
          apiEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Endpoint on which the REST APIs is accessible.',
              readOnly: true,
            }),
          ),
          availableVersion: Schema.optionalKey(
            Schema.Array(VersionSchema).annotate({
              description:
                'Output only. Available versions that the instance can be upgraded to using UpdateInstanceRequest.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time the instance was created.',
              readOnly: true,
            }),
          ),
          cryptoKeyConfig: Schema.optionalKey(
            CryptoKeyConfigSchema.annotate({
              description:
                'The crypto key configuration. This field is used by the Customer-Managed Encryption Keys (CMEK) feature.',
            }),
          ),
          dataprocServiceAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User-managed service account to set on Dataproc when Cloud Data Fusion creates Dataproc to run data processing pipelines. This allows users to have fine-grained access control on Dataproc's accesses to cloud resources.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of this instance.' }),
          ),
          disabledReason: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['DISABLED_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE']),
            ).annotate({
              description:
                'Output only. If the instance state is DISABLED, the reason for disabling the instance.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name for an instance.' }),
          ),
          enableRbac: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to enable granular role-based access control.',
            }),
          ),
          enableStackdriverLogging: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to enable Stackdriver Logging.' }),
          ),
          enableStackdriverMonitoring: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to enable Stackdriver Monitoring.' }),
          ),
          enableZoneSeparation: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to enable zone separation.' }),
          ),
          eventPublishConfig: Schema.optionalKey(
            EventPublishConfigSchema.annotate({
              description: 'Option to enable and pass metadata for event publishing.',
            }),
          ),
          gcsBucket: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Cloud Storage bucket generated by Data Fusion in the customer project.',
              readOnly: true,
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "The resource labels for instance to use to annotate any related underlying resources such as Compute Engine VMs. The character '=' is not allowed to be used within the labels.",
            }),
          ),
          networkConfig: Schema.optionalKey(
            NetworkConfigSchema.annotate({
              description:
                'Network configuration options. These are required when a private Data Fusion instance is to be created.',
            }),
          ),
          options: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Map of additional options used to configure the behavior of Data Fusion instance.',
            }),
          ),
          p4ServiceAccount: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. P4 service account for the customer project.',
              readOnly: true,
            }),
          ),
          privateInstance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether the Data Fusion instance should be private. If set to true, all Data Fusion nodes will have private IP addresses and will not be able to access the public internet.',
            }),
          ),
          serviceAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Deprecated. Use tenant_project_id instead to extract the tenant project ID.',
              readOnly: true,
            }),
          ),
          serviceEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Endpoint on which the Data Fusion UI is accessible.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description: 'Output only. The current state of this Data Fusion instance.',
              readOnly: true,
            }),
          ),
          stateMessage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Additional information about the current state of this Data Fusion instance if available.',
              readOnly: true,
            }),
          ),
          tenantProjectId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The name of the tenant project.',
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['TYPE_UNSPECIFIED', 'BASIC', 'ENTERPRISE', 'DEVELOPER']).annotate({
              description: 'Required. Instance type.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time the instance was last updated.',
              readOnly: true,
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({ description: 'Current version of Data Fusion.' }),
          ),
          zone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the zone in which the Data Fusion instance will be created. Only DEVELOPER instances use this field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameLocations: t.procedure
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
          includeUnrevealedLocations: Schema.optionalKey(Schema.Boolean),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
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
  postV1beta1NameCancel: t.procedure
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
  postV1beta1NameRestart: t.procedure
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
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameUpgrade: t.procedure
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
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentDnsPeerings: t.procedure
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
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDnsPeeringsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentDnsPeerings: t.procedure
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
          dnsPeeringId: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Optional description of the dns zone.',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({ description: 'Required. The dns name suffix of the zone.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The resource name of the dns peering zone. Format: projects/{project}/locations/{location}/instances/{instance}/dnsPeerings/{dns_peering}',
            }),
          ),
          targetNetwork: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Optional target network to which dns peering should happen.',
            }),
          ),
          targetProject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Optional target project to which dns peering should happen.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsPeeringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentInstances: t.procedure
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
    .output(Schema.toStandardSchemaV1(ListInstancesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentInstances: t.procedure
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
          instanceId: Schema.optionalKey(Schema.String),
          accelerators: Schema.optionalKey(
            Schema.Array(AcceleratorSchema).annotate({
              description: 'Output only. List of accelerators enabled for this CDF instance.',
              readOnly: true,
            }),
          ),
          apiEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Endpoint on which the REST APIs is accessible.',
              readOnly: true,
            }),
          ),
          availableVersion: Schema.optionalKey(
            Schema.Array(VersionSchema).annotate({
              description:
                'Output only. Available versions that the instance can be upgraded to using UpdateInstanceRequest.',
              readOnly: true,
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time the instance was created.',
              readOnly: true,
            }),
          ),
          cryptoKeyConfig: Schema.optionalKey(
            CryptoKeyConfigSchema.annotate({
              description:
                'The crypto key configuration. This field is used by the Customer-Managed Encryption Keys (CMEK) feature.',
            }),
          ),
          dataprocServiceAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "User-managed service account to set on Dataproc when Cloud Data Fusion creates Dataproc to run data processing pipelines. This allows users to have fine-grained access control on Dataproc's accesses to cloud resources.",
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of this instance.' }),
          ),
          disabledReason: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['DISABLED_REASON_UNSPECIFIED', 'KMS_KEY_ISSUE']),
            ).annotate({
              description:
                'Output only. If the instance state is DISABLED, the reason for disabling the instance.',
              readOnly: true,
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name for an instance.' }),
          ),
          enableRbac: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to enable granular role-based access control.',
            }),
          ),
          enableStackdriverLogging: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to enable Stackdriver Logging.' }),
          ),
          enableStackdriverMonitoring: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to enable Stackdriver Monitoring.' }),
          ),
          enableZoneSeparation: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Option to enable zone separation.' }),
          ),
          eventPublishConfig: Schema.optionalKey(
            EventPublishConfigSchema.annotate({
              description: 'Option to enable and pass metadata for event publishing.',
            }),
          ),
          gcsBucket: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Cloud Storage bucket generated by Data Fusion in the customer project.',
              readOnly: true,
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                "The resource labels for instance to use to annotate any related underlying resources such as Compute Engine VMs. The character '=' is not allowed to be used within the labels.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The name of this instance is in the form of projects/{project}/locations/{location}/instances/{instance}.',
              readOnly: true,
            }),
          ),
          networkConfig: Schema.optionalKey(
            NetworkConfigSchema.annotate({
              description:
                'Network configuration options. These are required when a private Data Fusion instance is to be created.',
            }),
          ),
          options: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Map of additional options used to configure the behavior of Data Fusion instance.',
            }),
          ),
          p4ServiceAccount: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. P4 service account for the customer project.',
              readOnly: true,
            }),
          ),
          privateInstance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether the Data Fusion instance should be private. If set to true, all Data Fusion nodes will have private IP addresses and will not be able to access the public internet.',
            }),
          ),
          serviceAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Deprecated. Use tenant_project_id instead to extract the tenant project ID.',
              readOnly: true,
            }),
          ),
          serviceEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Endpoint on which the Data Fusion UI is accessible.',
              readOnly: true,
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description: 'Output only. The current state of this Data Fusion instance.',
              readOnly: true,
            }),
          ),
          stateMessage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. Additional information about the current state of this Data Fusion instance if available.',
              readOnly: true,
            }),
          ),
          tenantProjectId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The name of the tenant project.',
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['TYPE_UNSPECIFIED', 'BASIC', 'ENTERPRISE', 'DEVELOPER']).annotate({
              description: 'Required. Instance type.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time the instance was last updated.',
              readOnly: true,
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({ description: 'Current version of Data Fusion.' }),
          ),
          zone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the zone in which the Data Fusion instance will be created. Only DEVELOPER instances use this field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentNamespaces: t.procedure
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
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'NAMESPACE_VIEW_UNSPECIFIED',
              'NAMESPACE_VIEW_BASIC',
              'NAMESPACE_VIEW_FULL',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNamespacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentVersions: t.procedure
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
          latestPatchOnly: Schema.optionalKey(Schema.Boolean),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAvailableVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceGetIamPolicy: t.procedure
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
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceRemoveIamPolicy: t.procedure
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveIamPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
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
            PolicySchema.annotate({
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
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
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
    .output(Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
