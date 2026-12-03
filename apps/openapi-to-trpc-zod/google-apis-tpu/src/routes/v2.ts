import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(RuntimeVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
  patchV2Name: t.procedure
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
        acceleratorConfig: AcceleratorConfigSchema.meta({
          description: 'The AccleratorConfig for the TPU Node.',
        }).exactOptional(),
        acceleratorType: z
          .string()
          .meta({
            description: 'Required. The type of hardware accelerators associated with this node.',
          })
          .exactOptional(),
        apiVersion: z
          .enum(['API_VERSION_UNSPECIFIED', 'V1_ALPHA1', 'V1', 'V2_ALPHA1', 'V2'])
          .meta({
            description: 'Output only. The API version that created this Node.',
            readOnly: true,
          })
          .exactOptional(),
        cidrBlock: z
          .string()
          .meta({
            description:
              "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time when the node was created.', readOnly: true })
          .exactOptional(),
        dataDisks: z
          .array(AttachedDiskSchema)
          .meta({ description: 'The additional data disks for the Node.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The user-supplied description of the TPU. Maximum of 512 characters.',
          })
          .exactOptional(),
        health: z
          .enum([
            'HEALTH_UNSPECIFIED',
            'HEALTHY',
            'TIMEOUT',
            'UNHEALTHY_TENSORFLOW',
            'UNHEALTHY_MAINTENANCE',
          ])
          .meta({ description: 'The health status of the TPU node.' })
          .exactOptional(),
        healthDescription: z
          .string()
          .meta({
            description:
              'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Output only. The unique identifier for the TPU Node.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Resource labels to represent user-provided metadata.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
          })
          .exactOptional(),
        networkConfig: NetworkConfigSchema.meta({
          description: 'Network configurations for the TPU node.',
        }).exactOptional(),
        networkEndpoints: z
          .array(NetworkEndpointSchema)
          .meta({
            description:
              'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
            readOnly: true,
          })
          .exactOptional(),
        runtimeVersion: z
          .string()
          .meta({ description: 'Required. The runtime version running in the Node.' })
          .exactOptional(),
        schedulingConfig: SchedulingConfigSchema.meta({
          description: 'The scheduling options for this node.',
        }).exactOptional(),
        serviceAccount: ServiceAccountSchema.meta({
          description:
            'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
        }).exactOptional(),
        shieldedInstanceConfig: ShieldedInstanceConfigSchema.meta({
          description: 'Shielded Instance options.',
        }).exactOptional(),
        state: z
          .enum([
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
          ])
          .meta({ description: 'Output only. The current state for the TPU Node.', readOnly: true })
          .exactOptional(),
        symptoms: z
          .array(SymptomSchema)
          .meta({
            description: 'Output only. The Symptoms that have occurred to the TPU Node.',
            readOnly: true,
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameLocations: t.procedure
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
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameOperations: t.procedure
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
  postV2NameCancel: t.procedure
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
  postV2NameGetGuestAttributes: t.procedure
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
        queryPath: z
          .string()
          .meta({ description: 'The guest attributes path to be queried.' })
          .exactOptional(),
        workerIds: z
          .array(z.string())
          .meta({
            description:
              "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
          })
          .exactOptional(),
      }),
    )
    .output(GetGuestAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameStart: t.procedure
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
  postV2NameStop: t.procedure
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
  getV2ParentAcceleratorTypes: t.procedure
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
    .output(ListAcceleratorTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentNodes: t.procedure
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
    .output(ListNodesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentNodes: t.procedure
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
        nodeId: z.string().exactOptional(),
        acceleratorConfig: AcceleratorConfigSchema.meta({
          description: 'The AccleratorConfig for the TPU Node.',
        }).exactOptional(),
        acceleratorType: z
          .string()
          .meta({
            description: 'Required. The type of hardware accelerators associated with this node.',
          })
          .exactOptional(),
        apiVersion: z
          .enum(['API_VERSION_UNSPECIFIED', 'V1_ALPHA1', 'V1', 'V2_ALPHA1', 'V2'])
          .meta({
            description: 'Output only. The API version that created this Node.',
            readOnly: true,
          })
          .exactOptional(),
        cidrBlock: z
          .string()
          .meta({
            description:
              "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time when the node was created.', readOnly: true })
          .exactOptional(),
        dataDisks: z
          .array(AttachedDiskSchema)
          .meta({ description: 'The additional data disks for the Node.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The user-supplied description of the TPU. Maximum of 512 characters.',
          })
          .exactOptional(),
        health: z
          .enum([
            'HEALTH_UNSPECIFIED',
            'HEALTHY',
            'TIMEOUT',
            'UNHEALTHY_TENSORFLOW',
            'UNHEALTHY_MAINTENANCE',
          ])
          .meta({ description: 'The health status of the TPU node.' })
          .exactOptional(),
        healthDescription: z
          .string()
          .meta({
            description:
              'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Output only. The unique identifier for the TPU Node.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Resource labels to represent user-provided metadata.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. Immutable. The name of the TPU.', readOnly: true })
          .exactOptional(),
        networkConfig: NetworkConfigSchema.meta({
          description: 'Network configurations for the TPU node.',
        }).exactOptional(),
        networkEndpoints: z
          .array(NetworkEndpointSchema)
          .meta({
            description:
              'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
            readOnly: true,
          })
          .exactOptional(),
        runtimeVersion: z
          .string()
          .meta({ description: 'Required. The runtime version running in the Node.' })
          .exactOptional(),
        schedulingConfig: SchedulingConfigSchema.meta({
          description: 'The scheduling options for this node.',
        }).exactOptional(),
        serviceAccount: ServiceAccountSchema.meta({
          description:
            'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
        }).exactOptional(),
        shieldedInstanceConfig: ShieldedInstanceConfigSchema.meta({
          description: 'Shielded Instance options.',
        }).exactOptional(),
        state: z
          .enum([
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
          ])
          .meta({ description: 'Output only. The current state for the TPU Node.', readOnly: true })
          .exactOptional(),
        symptoms: z
          .array(SymptomSchema)
          .meta({
            description: 'Output only. The Symptoms that have occurred to the TPU Node.',
            readOnly: true,
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentRuntimeVersions: t.procedure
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
    .output(ListRuntimeVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentGenerateServiceIdentity: t.procedure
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
      }),
    )
    .output(GenerateServiceIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
