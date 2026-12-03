import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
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
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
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
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Updates a single Data Fusion instance.',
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
        cryptoKeyConfig: CryptoKeyConfigSchema.exactOptional(),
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
        eventPublishConfig: EventPublishConfigSchema.exactOptional(),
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
        networkConfig: NetworkConfigSchema.exactOptional(),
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
    .output(OperationSchema),
  getV1beta1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/locations',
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
        includeUnrevealedLocations: z.stringbool().exactOptional(),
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
  getV1beta1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/operations',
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
  postV1beta1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:cancel',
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
  postV1beta1NameRestart: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:restart',
      tags: ['projects'],
      description:
        'Restart a single Data Fusion instance. At the end of an operation instance is fully restarted.',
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
  postV1beta1NameUpgrade: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:upgrade',
      tags: ['projects'],
      description:
        'Upgrade a single Data Fusion instance. At the end of an operation instance is fully upgraded.',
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
  getV1beta1ParentDnsPeerings: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/dnsPeerings',
      tags: ['projects'],
      description: 'Lists DNS peerings for a given resource.',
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
    .output(ListDnsPeeringsResponseSchema),
  postV1beta1ParentDnsPeerings: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/dnsPeerings',
      tags: ['projects'],
      description: 'Creates DNS peering on the given resource.',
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
    .output(DnsPeeringSchema),
  getV1beta1ParentInstances: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/instances',
      tags: ['projects'],
      description: 'Lists Data Fusion instances in the specified project and location.',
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
    .output(ListInstancesResponseSchema),
  postV1beta1ParentInstances: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/instances',
      tags: ['projects'],
      description: 'Creates a new Data Fusion instance in the specified project and location.',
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
        cryptoKeyConfig: CryptoKeyConfigSchema.exactOptional(),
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
        eventPublishConfig: EventPublishConfigSchema.exactOptional(),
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
        networkConfig: NetworkConfigSchema.exactOptional(),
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
    .output(OperationSchema),
  getV1beta1ParentNamespaces: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/namespaces',
      tags: ['projects'],
      description: 'List namespaces in a given instance',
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
        view: z
          .enum(['NAMESPACE_VIEW_UNSPECIFIED', 'NAMESPACE_VIEW_BASIC', 'NAMESPACE_VIEW_FULL'])
          .exactOptional(),
      }),
    )
    .output(ListNamespacesResponseSchema),
  getV1beta1ParentVersions: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/versions',
      tags: ['projects'],
      description:
        'Lists possible versions for Data Fusion instances in the specified project and location.',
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
        latestPatchOnly: z.stringbool().exactOptional(),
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
    .output(ListAvailableVersionsResponseSchema),
  getV1beta1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        'options.requestedPolicyVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(PolicySchema),
  postV1beta1ResourceRemoveIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:removeIamPolicy',
      tags: ['projects'],
      description: 'Remove IAM policy that is currently set on the given resource.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
    .output(RemoveIamPolicyResponseSchema),
  postV1beta1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        policy: PolicySchema.exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema),
  postV1beta1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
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
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
