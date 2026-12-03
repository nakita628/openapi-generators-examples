import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(RuntimeVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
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
  patchV2Name: t.procedure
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
        acceleratorConfig: v.optional(
          v.pipe(AcceleratorConfigSchema, v.description('The AccleratorConfig for the TPU Node.')),
        ),
        acceleratorType: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The type of hardware accelerators associated with this node.'),
          ),
        ),
        apiVersion: v.optional(
          v.pipe(
            v.picklist(['API_VERSION_UNSPECIFIED', 'V1_ALPHA1', 'V1', 'V2_ALPHA1', 'V2']),
            v.description('Output only. The API version that created this Node.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        cidrBlock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the node was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataDisks: v.optional(
          v.pipe(
            v.array(AttachedDiskSchema),
            v.description('The additional data disks for the Node.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The user-supplied description of the TPU. Maximum of 512 characters.'),
          ),
        ),
        health: v.optional(
          v.pipe(
            v.picklist([
              'HEALTH_UNSPECIFIED',
              'HEALTHY',
              'TIMEOUT',
              'UNHEALTHY_TENSORFLOW',
              'UNHEALTHY_MAINTENANCE',
            ]),
            v.description('The health status of the TPU node.'),
          ),
        ),
        healthDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique identifier for the TPU Node.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Resource labels to represent user-provided metadata.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
            ),
          ),
        ),
        networkConfig: v.optional(
          v.pipe(NetworkConfigSchema, v.description('Network configurations for the TPU node.')),
        ),
        networkEndpoints: v.optional(
          v.pipe(
            v.array(NetworkEndpointSchema),
            v.description(
              'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        runtimeVersion: v.optional(
          v.pipe(v.string(), v.description('Required. The runtime version running in the Node.')),
        ),
        schedulingConfig: v.optional(
          v.pipe(SchedulingConfigSchema, v.description('The scheduling options for this node.')),
        ),
        serviceAccount: v.optional(
          v.pipe(
            ServiceAccountSchema,
            v.description(
              'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
            ),
          ),
        ),
        shieldedInstanceConfig: v.optional(
          v.pipe(ShieldedInstanceConfigSchema, v.description('Shielded Instance options.')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Output only. The current state for the TPU Node.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        symptoms: v.optional(
          v.pipe(
            v.array(SymptomSchema),
            v.description('Output only. The Symptoms that have occurred to the TPU Node.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameLocations: t.procedure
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
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameOperations: t.procedure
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
  postV2NameCancel: t.procedure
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
  postV2NameGetGuestAttributes: t.procedure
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
        queryPath: v.optional(
          v.pipe(v.string(), v.description('The guest attributes path to be queried.')),
        ),
        workerIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
            ),
          ),
        ),
      }),
    )
    .output(GetGuestAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameStart: t.procedure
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
  postV2NameStop: t.procedure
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
  getV2ParentAcceleratorTypes: t.procedure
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
    .output(ListAcceleratorTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentNodes: t.procedure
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
    .output(ListNodesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentNodes: t.procedure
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
        nodeId: v.optional(v.string()),
        acceleratorConfig: v.optional(
          v.pipe(AcceleratorConfigSchema, v.description('The AccleratorConfig for the TPU Node.')),
        ),
        acceleratorType: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The type of hardware accelerators associated with this node.'),
          ),
        ),
        apiVersion: v.optional(
          v.pipe(
            v.picklist(['API_VERSION_UNSPECIFIED', 'V1_ALPHA1', 'V1', 'V2_ALPHA1', 'V2']),
            v.description('Output only. The API version that created this Node.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        cidrBlock: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the node was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataDisks: v.optional(
          v.pipe(
            v.array(AttachedDiskSchema),
            v.description('The additional data disks for the Node.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The user-supplied description of the TPU. Maximum of 512 characters.'),
          ),
        ),
        health: v.optional(
          v.pipe(
            v.picklist([
              'HEALTH_UNSPECIFIED',
              'HEALTHY',
              'TIMEOUT',
              'UNHEALTHY_TENSORFLOW',
              'UNHEALTHY_MAINTENANCE',
            ]),
            v.description('The health status of the TPU node.'),
          ),
        ),
        healthDescription: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The unique identifier for the TPU Node.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Resource labels to represent user-provided metadata.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Immutable. The name of the TPU.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        networkConfig: v.optional(
          v.pipe(NetworkConfigSchema, v.description('Network configurations for the TPU node.')),
        ),
        networkEndpoints: v.optional(
          v.pipe(
            v.array(NetworkEndpointSchema),
            v.description(
              'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        runtimeVersion: v.optional(
          v.pipe(v.string(), v.description('Required. The runtime version running in the Node.')),
        ),
        schedulingConfig: v.optional(
          v.pipe(SchedulingConfigSchema, v.description('The scheduling options for this node.')),
        ),
        serviceAccount: v.optional(
          v.pipe(
            ServiceAccountSchema,
            v.description(
              'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
            ),
          ),
        ),
        shieldedInstanceConfig: v.optional(
          v.pipe(ShieldedInstanceConfigSchema, v.description('Shielded Instance options.')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Output only. The current state for the TPU Node.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        symptoms: v.optional(
          v.pipe(
            v.array(SymptomSchema),
            v.description('Output only. The Symptoms that have occurred to the TPU Node.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentRuntimeVersions: t.procedure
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
    .output(ListRuntimeVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentGenerateServiceIdentity: t.procedure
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
      }),
    )
    .output(GenerateServiceIdentityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
