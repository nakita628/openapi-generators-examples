import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV2Name: oc
    .route({
      method: 'GET',
      path: '/v2/{name}',
      tags: ['projects'],
      description: 'Gets a runtime version.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(RuntimeVersionSchema),
  deleteV2Name: oc
    .route({
      method: 'DELETE',
      path: '/v2/{name}',
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV2Name: oc
    .route({
      method: 'PATCH',
      path: '/v2/{name}',
      tags: ['projects'],
      description: 'Updates the configurations of a node.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        acceleratorConfig: v.optional(AcceleratorConfigSchema),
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
        networkConfig: v.optional(NetworkConfigSchema),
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
        schedulingConfig: v.optional(SchedulingConfigSchema),
        serviceAccount: v.optional(ServiceAccountSchema),
        shieldedInstanceConfig: v.optional(ShieldedInstanceConfigSchema),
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
    .output(OperationSchema),
  getV2NameLocations: oc
    .route({
      method: 'GET',
      path: '/v2/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV2NameOperations: oc
    .route({
      method: 'GET',
      path: '/v2/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema),
  postV2NameCancel: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV2NameGetGuestAttributes: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:getGuestAttributes',
      tags: ['projects'],
      description: 'Retrieves the guest attributes for the node.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
    .output(GetGuestAttributesResponseSchema),
  postV2NameStart: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:start',
      tags: ['projects'],
      description: 'Starts a node.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postV2NameStop: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:stop',
      tags: ['projects'],
      description: 'Stops a node. This operation is only available with single TPU nodes.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  getV2ParentAcceleratorTypes: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/acceleratorTypes',
      tags: ['projects'],
      description: 'Lists accelerator types supported by this API.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAcceleratorTypesResponseSchema),
  getV2ParentNodes: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/nodes',
      tags: ['projects'],
      description: 'Lists nodes.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListNodesResponseSchema),
  postV2ParentNodes: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/nodes',
      tags: ['projects'],
      description: 'Creates a node.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        nodeId: v.optional(v.string()),
        acceleratorConfig: v.optional(AcceleratorConfigSchema),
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
        networkConfig: v.optional(NetworkConfigSchema),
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
        schedulingConfig: v.optional(SchedulingConfigSchema),
        serviceAccount: v.optional(ServiceAccountSchema),
        shieldedInstanceConfig: v.optional(ShieldedInstanceConfigSchema),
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
    .output(OperationSchema),
  getV2ParentRuntimeVersions: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/runtimeVersions',
      tags: ['projects'],
      description: 'Lists runtime versions supported by this API.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListRuntimeVersionsResponseSchema),
  postV2ParentGenerateServiceIdentity: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}:generateServiceIdentity',
      tags: ['projects'],
      description: 'Generates the Cloud TPU service identity for the project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GenerateServiceIdentityResponseSchema),
}
