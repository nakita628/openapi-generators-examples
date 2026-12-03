import { oc } from '@orpc/contract'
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
  patchV1beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Updates a single Data Fusion instance.',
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
        cryptoKeyConfig: v.optional(CryptoKeyConfigSchema),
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
        eventPublishConfig: v.optional(EventPublishConfigSchema),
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
        networkConfig: v.optional(NetworkConfigSchema),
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
        includeUnrevealedLocations: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
  getV1beta1ParentDnsPeerings: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/dnsPeerings',
      tags: ['projects'],
      description: 'Lists DNS peerings for a given resource.',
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
        cryptoKeyConfig: v.optional(CryptoKeyConfigSchema),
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
        eventPublishConfig: v.optional(EventPublishConfigSchema),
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
        networkConfig: v.optional(NetworkConfigSchema),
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
        view: v.optional(
          v.picklist(['NAMESPACE_VIEW_UNSPECIFIED', 'NAMESPACE_VIEW_BASIC', 'NAMESPACE_VIEW_FULL']),
        ),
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
        latestPatchOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        resource: v.string(),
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
        'options.requestedPolicyVersion': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        resource: v.string(),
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
      v.object({
        resource: v.string(),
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
        policy: v.optional(PolicySchema),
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
      v.object({
        resource: v.string(),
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
    .output(TestIamPermissionsResponseSchema),
}
