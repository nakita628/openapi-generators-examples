import { oc } from '@orpc/contract'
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
        updateMask: z.string().exactOptional(),
        acceleratorConfig: AcceleratorConfigSchema.exactOptional(),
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
        networkConfig: NetworkConfigSchema.exactOptional(),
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
        schedulingConfig: SchedulingConfigSchema.exactOptional(),
        serviceAccount: ServiceAccountSchema.exactOptional(),
        shieldedInstanceConfig: ShieldedInstanceConfigSchema.exactOptional(),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
        nodeId: z.string().exactOptional(),
        acceleratorConfig: AcceleratorConfigSchema.exactOptional(),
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
        networkConfig: NetworkConfigSchema.exactOptional(),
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
        schedulingConfig: SchedulingConfigSchema.exactOptional(),
        serviceAccount: ServiceAccountSchema.exactOptional(),
        shieldedInstanceConfig: ShieldedInstanceConfigSchema.exactOptional(),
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
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
      }),
    )
    .output(GenerateServiceIdentityResponseSchema),
}
