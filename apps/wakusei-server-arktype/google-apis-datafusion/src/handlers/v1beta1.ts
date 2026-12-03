import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1beta1Name = os
  .route({
    method: 'PATCH',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Updates a single Data Fusion instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'accelerators?': type(AcceleratorSchema)
        .array()
        .describe('Output only. List of accelerators enabled for this CDF instance.'),
      'apiEndpoint?': type('string').describe(
        'Output only. Endpoint on which the REST APIs is accessible.',
      ),
      'availableVersion?': type(VersionSchema)
        .array()
        .describe(
          'Output only. Available versions that the instance can be upgraded to using UpdateInstanceRequest.',
        ),
      'createTime?': type('string').describe('Output only. The time the instance was created.'),
      'cryptoKeyConfig?': CryptoKeyConfigSchema,
      'dataprocServiceAccount?': type('string').describe(
        "User-managed service account to set on Dataproc when Cloud Data Fusion creates Dataproc to run data processing pipelines. This allows users to have fine-grained access control on Dataproc's accesses to cloud resources.",
      ),
      'description?': type('string').describe('A description of this instance.'),
      'disabledReason?': type("'DISABLED_REASON_UNSPECIFIED' | 'KMS_KEY_ISSUE'")
        .array()
        .describe(
          'Output only. If the instance state is DISABLED, the reason for disabling the instance.',
        ),
      'displayName?': type('string').describe('Display name for an instance.'),
      'enableRbac?': type('boolean').describe(
        'Option to enable granular role-based access control.',
      ),
      'enableStackdriverLogging?': type('boolean').describe(
        'Option to enable Stackdriver Logging.',
      ),
      'enableStackdriverMonitoring?': type('boolean').describe(
        'Option to enable Stackdriver Monitoring.',
      ),
      'enableZoneSeparation?': type('boolean').describe('Option to enable zone separation.'),
      'eventPublishConfig?': EventPublishConfigSchema,
      'gcsBucket?': type('string').describe(
        'Output only. Cloud Storage bucket generated by Data Fusion in the customer project.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        "The resource labels for instance to use to annotate any related underlying resources such as Compute Engine VMs. The character '=' is not allowed to be used within the labels.",
      ),
      'networkConfig?': NetworkConfigSchema,
      'options?': type({ '[string]': 'string' }).describe(
        'Map of additional options used to configure the behavior of Data Fusion instance.',
      ),
      'p4ServiceAccount?': type('string').describe(
        'Output only. P4 service account for the customer project.',
      ),
      'privateInstance?': type('boolean').describe(
        'Specifies whether the Data Fusion instance should be private. If set to true, all Data Fusion nodes will have private IP addresses and will not be able to access the public internet.',
      ),
      'serviceAccount?': type('string').describe(
        'Output only. Deprecated. Use tenant_project_id instead to extract the tenant project ID.',
      ),
      'serviceEndpoint?': type('string').describe(
        'Output only. Endpoint on which the Data Fusion UI is accessible.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'RUNNING' | 'FAILED' | 'DELETING' | 'UPGRADING' | 'RESTARTING' | 'UPDATING' | 'AUTO_UPDATING' | 'AUTO_UPGRADING' | 'DISABLED'",
      ).describe('Output only. The current state of this Data Fusion instance.'),
      'stateMessage?': type('string').describe(
        'Output only. Additional information about the current state of this Data Fusion instance if available.',
      ),
      'tenantProjectId?': type('string').describe('Output only. The name of the tenant project.'),
      'type?': type("'TYPE_UNSPECIFIED' | 'BASIC' | 'ENTERPRISE' | 'DEVELOPER'").describe(
        'Required. Instance type.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The time the instance was last updated.',
      ),
      'version?': type('string').describe('Current version of Data Fusion.'),
      'zone?': type('string').describe(
        'Name of the zone in which the Data Fusion instance will be created. Only DEVELOPER instances use this field.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'includeUnrevealedLocations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameRestart = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:restart',
    tags: ['projects'],
    description:
      'Restart a single Data Fusion instance. At the end of an operation instance is fully restarted.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameUpgrade = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:upgrade',
    tags: ['projects'],
    description:
      'Upgrade a single Data Fusion instance. At the end of an operation instance is fully upgraded.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentDnsPeerings = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/dnsPeerings',
    tags: ['projects'],
    description: 'Lists DNS peerings for a given resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListDnsPeeringsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentDnsPeerings = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/dnsPeerings',
    tags: ['projects'],
    description: 'Creates DNS peering on the given resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'dnsPeeringId?': type('string'),
      'description?': type('string').describe('Optional. Optional description of the dns zone.'),
      'domain?': type('string').describe('Required. The dns name suffix of the zone.'),
      'name?': type('string').describe(
        'Required. The resource name of the dns peering zone. Format: projects/{project}/locations/{location}/instances/{instance}/dnsPeerings/{dns_peering}',
      ),
      'targetNetwork?': type('string').describe(
        'Optional. Optional target network to which dns peering should happen.',
      ),
      'targetProject?': type('string').describe(
        'Optional. Optional target project to which dns peering should happen.',
      ),
    }),
  )
  .output(DnsPeeringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentInstances = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/instances',
    tags: ['projects'],
    description: 'Lists Data Fusion instances in the specified project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentInstances = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/instances',
    tags: ['projects'],
    description: 'Creates a new Data Fusion instance in the specified project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'instanceId?': type('string'),
      'accelerators?': type(AcceleratorSchema)
        .array()
        .describe('Output only. List of accelerators enabled for this CDF instance.'),
      'apiEndpoint?': type('string').describe(
        'Output only. Endpoint on which the REST APIs is accessible.',
      ),
      'availableVersion?': type(VersionSchema)
        .array()
        .describe(
          'Output only. Available versions that the instance can be upgraded to using UpdateInstanceRequest.',
        ),
      'createTime?': type('string').describe('Output only. The time the instance was created.'),
      'cryptoKeyConfig?': CryptoKeyConfigSchema,
      'dataprocServiceAccount?': type('string').describe(
        "User-managed service account to set on Dataproc when Cloud Data Fusion creates Dataproc to run data processing pipelines. This allows users to have fine-grained access control on Dataproc's accesses to cloud resources.",
      ),
      'description?': type('string').describe('A description of this instance.'),
      'disabledReason?': type("'DISABLED_REASON_UNSPECIFIED' | 'KMS_KEY_ISSUE'")
        .array()
        .describe(
          'Output only. If the instance state is DISABLED, the reason for disabling the instance.',
        ),
      'displayName?': type('string').describe('Display name for an instance.'),
      'enableRbac?': type('boolean').describe(
        'Option to enable granular role-based access control.',
      ),
      'enableStackdriverLogging?': type('boolean').describe(
        'Option to enable Stackdriver Logging.',
      ),
      'enableStackdriverMonitoring?': type('boolean').describe(
        'Option to enable Stackdriver Monitoring.',
      ),
      'enableZoneSeparation?': type('boolean').describe('Option to enable zone separation.'),
      'eventPublishConfig?': EventPublishConfigSchema,
      'gcsBucket?': type('string').describe(
        'Output only. Cloud Storage bucket generated by Data Fusion in the customer project.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        "The resource labels for instance to use to annotate any related underlying resources such as Compute Engine VMs. The character '=' is not allowed to be used within the labels.",
      ),
      'name?': type('string').describe(
        'Output only. The name of this instance is in the form of projects/{project}/locations/{location}/instances/{instance}.',
      ),
      'networkConfig?': NetworkConfigSchema,
      'options?': type({ '[string]': 'string' }).describe(
        'Map of additional options used to configure the behavior of Data Fusion instance.',
      ),
      'p4ServiceAccount?': type('string').describe(
        'Output only. P4 service account for the customer project.',
      ),
      'privateInstance?': type('boolean').describe(
        'Specifies whether the Data Fusion instance should be private. If set to true, all Data Fusion nodes will have private IP addresses and will not be able to access the public internet.',
      ),
      'serviceAccount?': type('string').describe(
        'Output only. Deprecated. Use tenant_project_id instead to extract the tenant project ID.',
      ),
      'serviceEndpoint?': type('string').describe(
        'Output only. Endpoint on which the Data Fusion UI is accessible.',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'CREATING' | 'RUNNING' | 'FAILED' | 'DELETING' | 'UPGRADING' | 'RESTARTING' | 'UPDATING' | 'AUTO_UPDATING' | 'AUTO_UPGRADING' | 'DISABLED'",
      ).describe('Output only. The current state of this Data Fusion instance.'),
      'stateMessage?': type('string').describe(
        'Output only. Additional information about the current state of this Data Fusion instance if available.',
      ),
      'tenantProjectId?': type('string').describe('Output only. The name of the tenant project.'),
      'type?': type("'TYPE_UNSPECIFIED' | 'BASIC' | 'ENTERPRISE' | 'DEVELOPER'").describe(
        'Required. Instance type.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The time the instance was last updated.',
      ),
      'version?': type('string').describe('Current version of Data Fusion.'),
      'zone?': type('string').describe(
        'Name of the zone in which the Data Fusion instance will be created. Only DEVELOPER instances use this field.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentNamespaces = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/namespaces',
    tags: ['projects'],
    description: 'List namespaces in a given instance',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type(
        "'NAMESPACE_VIEW_UNSPECIFIED' | 'NAMESPACE_VIEW_BASIC' | 'NAMESPACE_VIEW_FULL'",
      ),
    }),
  )
  .output(ListNamespacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentVersions = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/versions',
    tags: ['projects'],
    description:
      'Lists possible versions for Data Fusion instances in the specified project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'latestPatchOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListAvailableVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1beta1/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceRemoveIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:removeIamPolicy',
    tags: ['projects'],
    description: 'Remove IAM policy that is currently set on the given resource.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(RemoveIamPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'policy?': PolicySchema,
      'updateMask?': type('string').describe(
        'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      ),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:testIamPermissions',
    tags: ['projects'],
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resource: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'permissions?': type('string[]').describe(
        'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      ),
    }),
  )
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
