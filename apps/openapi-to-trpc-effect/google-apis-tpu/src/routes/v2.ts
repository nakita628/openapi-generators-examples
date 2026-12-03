import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceleratorConfigSchema,
  AttachedDiskSchema,
  EmptySchema,
  GenerateServiceIdentityResponseSchema,
  GetGuestAttributesResponseSchema,
  ListAcceleratorTypesResponseSchema,
  ListLocationsResponseSchema,
  ListNodesResponseSchema,
  ListOperationsResponseSchema,
  ListRuntimeVersionsResponseSchema,
  NetworkConfigSchema,
  NetworkEndpointSchema,
  OperationSchema,
  RuntimeVersionSchema,
  SchedulingConfigSchema,
  ServiceAccountSchema,
  ShieldedInstanceConfigSchema,
  SymptomSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Name: t.procedure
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
    .output(Schema.toStandardSchemaV1(RuntimeVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
  patchV2Name: t.procedure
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
          acceleratorConfig: Schema.optionalKey(
            AcceleratorConfigSchema.annotate({
              description: 'The AccleratorConfig for the TPU Node.',
            }),
          ),
          acceleratorType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The type of hardware accelerators associated with this node.',
            }),
          ),
          apiVersion: Schema.optionalKey(
            Schema.Literals([
              'API_VERSION_UNSPECIFIED',
              'V1_ALPHA1',
              'V1',
              'V2_ALPHA1',
              'V2',
            ]).annotate({
              description: 'Output only. The API version that created this Node.',
              readOnly: true,
            }),
          ),
          cidrBlock: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the node was created.',
              readOnly: true,
            }),
          ),
          dataDisks: Schema.optionalKey(
            Schema.Array(AttachedDiskSchema).annotate({
              description: 'The additional data disks for the Node.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user-supplied description of the TPU. Maximum of 512 characters.',
            }),
          ),
          health: Schema.optionalKey(
            Schema.Literals([
              'HEALTH_UNSPECIFIED',
              'HEALTHY',
              'TIMEOUT',
              'UNHEALTHY_TENSORFLOW',
              'UNHEALTHY_MAINTENANCE',
            ]).annotate({ description: 'The health status of the TPU node.' }),
          ),
          healthDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The unique identifier for the TPU Node.',
              readOnly: true,
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Resource labels to represent user-provided metadata.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
            }),
          ),
          networkConfig: Schema.optionalKey(
            NetworkConfigSchema.annotate({
              description: 'Network configurations for the TPU node.',
            }),
          ),
          networkEndpoints: Schema.optionalKey(
            Schema.Array(NetworkEndpointSchema).annotate({
              description:
                'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
              readOnly: true,
            }),
          ),
          runtimeVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The runtime version running in the Node.',
            }),
          ),
          schedulingConfig: Schema.optionalKey(
            SchedulingConfigSchema.annotate({
              description: 'The scheduling options for this node.',
            }),
          ),
          serviceAccount: Schema.optionalKey(
            ServiceAccountSchema.annotate({
              description:
                'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
            }),
          ),
          shieldedInstanceConfig: Schema.optionalKey(
            ShieldedInstanceConfigSchema.annotate({ description: 'Shielded Instance options.' }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'CREATING',
              'READY',
              'RESTARTING',
              'REIMAGING',
              'DELETING',
              'REPAIRING',
              'STOPPED',
              'STOPPING',
              'STARTING',
              'PREEMPTED',
              'TERMINATED',
              'HIDING',
              'HIDDEN',
              'UNHIDING',
            ]).annotate({
              description: 'Output only. The current state for the TPU Node.',
              readOnly: true,
            }),
          ),
          symptoms: Schema.optionalKey(
            Schema.Array(SymptomSchema).annotate({
              description: 'Output only. The Symptoms that have occurred to the TPU Node.',
              readOnly: true,
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameLocations: t.procedure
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
  getV2NameOperations: t.procedure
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
  postV2NameCancel: t.procedure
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
  postV2NameGetGuestAttributes: t.procedure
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
          queryPath: Schema.optionalKey(
            Schema.String.annotate({ description: 'The guest attributes path to be queried.' }),
          ),
          workerIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGuestAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameStart: t.procedure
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
  postV2NameStop: t.procedure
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
  getV2ParentAcceleratorTypes: t.procedure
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
    .output(Schema.toStandardSchemaV1(ListAcceleratorTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentNodes: t.procedure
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
    .output(Schema.toStandardSchemaV1(ListNodesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentNodes: t.procedure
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
          nodeId: Schema.optionalKey(Schema.String),
          acceleratorConfig: Schema.optionalKey(
            AcceleratorConfigSchema.annotate({
              description: 'The AccleratorConfig for the TPU Node.',
            }),
          ),
          acceleratorType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The type of hardware accelerators associated with this node.',
            }),
          ),
          apiVersion: Schema.optionalKey(
            Schema.Literals([
              'API_VERSION_UNSPECIFIED',
              'V1_ALPHA1',
              'V1',
              'V2_ALPHA1',
              'V2',
            ]).annotate({
              description: 'Output only. The API version that created this Node.',
              readOnly: true,
            }),
          ),
          cidrBlock: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the node was created.',
              readOnly: true,
            }),
          ),
          dataDisks: Schema.optionalKey(
            Schema.Array(AttachedDiskSchema).annotate({
              description: 'The additional data disks for the Node.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user-supplied description of the TPU. Maximum of 512 characters.',
            }),
          ),
          health: Schema.optionalKey(
            Schema.Literals([
              'HEALTH_UNSPECIFIED',
              'HEALTHY',
              'TIMEOUT',
              'UNHEALTHY_TENSORFLOW',
              'UNHEALTHY_MAINTENANCE',
            ]).annotate({ description: 'The health status of the TPU node.' }),
          ),
          healthDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The unique identifier for the TPU Node.',
              readOnly: true,
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Resource labels to represent user-provided metadata.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. Immutable. The name of the TPU.',
              readOnly: true,
            }),
          ),
          networkConfig: Schema.optionalKey(
            NetworkConfigSchema.annotate({
              description: 'Network configurations for the TPU node.',
            }),
          ),
          networkEndpoints: Schema.optionalKey(
            Schema.Array(NetworkEndpointSchema).annotate({
              description:
                'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
              readOnly: true,
            }),
          ),
          runtimeVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The runtime version running in the Node.',
            }),
          ),
          schedulingConfig: Schema.optionalKey(
            SchedulingConfigSchema.annotate({
              description: 'The scheduling options for this node.',
            }),
          ),
          serviceAccount: Schema.optionalKey(
            ServiceAccountSchema.annotate({
              description:
                'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
            }),
          ),
          shieldedInstanceConfig: Schema.optionalKey(
            ShieldedInstanceConfigSchema.annotate({ description: 'Shielded Instance options.' }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'CREATING',
              'READY',
              'RESTARTING',
              'REIMAGING',
              'DELETING',
              'REPAIRING',
              'STOPPED',
              'STOPPING',
              'STARTING',
              'PREEMPTED',
              'TERMINATED',
              'HIDING',
              'HIDDEN',
              'UNHIDING',
            ]).annotate({
              description: 'Output only. The current state for the TPU Node.',
              readOnly: true,
            }),
          ),
          symptoms: Schema.optionalKey(
            Schema.Array(SymptomSchema).annotate({
              description: 'Output only. The Symptoms that have occurred to the TPU Node.',
              readOnly: true,
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentRuntimeVersions: t.procedure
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
    .output(Schema.toStandardSchemaV1(ListRuntimeVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentGenerateServiceIdentity: t.procedure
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateServiceIdentityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
