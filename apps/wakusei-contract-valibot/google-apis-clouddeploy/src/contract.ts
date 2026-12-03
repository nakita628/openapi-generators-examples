import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AbandonReleaseResponseSchema,
  AdvanceRolloutResponseSchema,
  AnthosClusterSchema,
  ApproveRolloutResponseSchema,
  BuildArtifactSchema,
  CloudRunLocationSchema,
  DeliveryPipelineSchema,
  EmptySchema,
  ExecutionConfigSchema,
  GkeClusterSchema,
  IgnoreJobResponseSchema,
  ListDeliveryPipelinesResponseSchema,
  ListJobRunsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListReleasesResponseSchema,
  ListRolloutsResponseSchema,
  ListTargetsResponseSchema,
  MetadataSchema,
  MultiTargetSchema,
  OperationSchema,
  PhaseSchema,
  PipelineConditionSchema,
  PolicySchema,
  ReleaseConditionSchema,
  RetryJobResponseSchema,
  SerialPipelineSchema,
  TargetArtifactSchema,
  TargetRenderSchema,
  TargetSchema,
  TerminateJobRunResponseSchema,
  TestIamPermissionsResponseSchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Gets details of a single Target.',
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
    .output(TargetSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes a single Target.',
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
        allowMissing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        etag: v.optional(v.string()),
        requestId: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Updates the parameters of a single Target.',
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
        allowMissing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        requestId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
            ),
          ),
        ),
        anthosCluster: v.optional(AnthosClusterSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the `Target` was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. Description of the `Target`. Max length is 255 characters.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        executionConfigs: v.optional(
          v.pipe(
            v.array(ExecutionConfigSchema),
            v.description(
              'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
            ),
          ),
        ),
        gke: v.optional(GkeClusterSchema),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
            ),
          ),
        ),
        multiTarget: v.optional(MultiTargetSchema),
        requireApproval: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Optional. Whether or not the `Target` requires approval.'),
          ),
        ),
        run: v.optional(CloudRunLocationSchema),
        targetId: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Resource id of the `Target`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unique identifier of the `Target`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Most recent time at which the `Target` was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/locations',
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
  getV1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/operations',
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
  postV1NameAbandon: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:abandon',
      tags: ['projects'],
      description: 'Abandons a Release in the Delivery Pipeline.',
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
    .output(AbandonReleaseResponseSchema),
  postV1NameAdvance: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:advance',
      tags: ['projects'],
      description: 'Advances a Rollout in a given project and location.',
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
        phaseId: v.optional(
          v.pipe(v.string(), v.description('Required. The phase ID to advance the `Rollout` to.')),
        ),
      }),
    )
    .output(AdvanceRolloutResponseSchema),
  postV1NameApprove: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:approve',
      tags: ['projects'],
      description: 'Approves a Rollout.',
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
        approved: v.optional(
          v.pipe(v.boolean(), v.description('Required. True = approve; false = reject')),
        ),
      }),
    )
    .output(ApproveRolloutResponseSchema),
  postV1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:cancel',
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
  postV1NameTerminate: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:terminate',
      tags: ['projects'],
      description: 'Terminates a Job Run in a given project and location.',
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
    .output(TerminateJobRunResponseSchema),
  getV1ParentDeliveryPipelines: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/deliveryPipelines',
      tags: ['projects'],
      description: 'Lists DeliveryPipelines in a given project and location.',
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
    .output(ListDeliveryPipelinesResponseSchema),
  postV1ParentDeliveryPipelines: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/deliveryPipelines',
      tags: ['projects'],
      description: 'Creates a new DeliveryPipeline in a given project and location.',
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
        deliveryPipelineId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
            ),
          ),
        ),
        condition: v.optional(PipelineConditionSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the pipeline was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the `DeliveryPipeline`. Max length is 255 characters.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
            ),
          ),
        ),
        serialPipeline: v.optional(SerialPipelineSchema),
        suspended: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
            ),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unique identifier of the `DeliveryPipeline`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Most recent time at which the pipeline was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1ParentJobRuns: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/jobRuns',
      tags: ['projects'],
      description: 'Lists JobRuns in a given project and location.',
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
    .output(ListJobRunsResponseSchema),
  getV1ParentReleases: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/releases',
      tags: ['projects'],
      description: 'Lists Releases in a given project and location.',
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
    .output(ListReleasesResponseSchema),
  postV1ParentReleases: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/releases',
      tags: ['projects'],
      description: 'Creates a new Release in a given project and location.',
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
        releaseId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        abandoned: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Indicates whether this is an abandoned release.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
            ),
          ),
        ),
        buildArtifacts: v.optional(
          v.pipe(
            v.array(BuildArtifactSchema),
            v.description('List of artifacts to pass through to Skaffold command.'),
          ),
        ),
        condition: v.optional(ReleaseConditionSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the `Release` was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deliveryPipelineSnapshot: v.optional(DeliveryPipelineSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the `Release`. Max length is 255 characters.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
            ),
          ),
        ),
        renderEndTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the render completed.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        renderStartTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the render began.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        renderState: v.optional(
          v.pipe(
            v.picklist(['RENDER_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'IN_PROGRESS']),
            v.description('Output only. Current state of the render operation.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        skaffoldConfigPath: v.optional(
          v.pipe(
            v.string(),
            v.description('Filepath of the Skaffold config inside of the config URI.'),
          ),
        ),
        skaffoldConfigUri: v.optional(
          v.pipe(
            v.string(),
            v.description('Cloud Storage URI of tar.gz archive containing Skaffold configuration.'),
          ),
        ),
        skaffoldVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
            ),
          ),
        ),
        targetArtifacts: v.optional(
          v.pipe(
            v.record(v.string(), TargetArtifactSchema),
            v.description(
              'Output only. Map from target ID to the target artifacts created during the render operation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetRenders: v.optional(
          v.pipe(
            v.record(v.string(), TargetRenderSchema),
            v.description(
              'Output only. Map from target ID to details of the render operation for that target.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetSnapshots: v.optional(
          v.pipe(
            v.array(TargetSchema),
            v.description('Output only. Snapshot of the targets taken at release creation time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unique identifier of the `Release`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1ParentRollouts: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/rollouts',
      tags: ['projects'],
      description: 'Lists Rollouts in a given project and location.',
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
    .output(ListRolloutsResponseSchema),
  postV1ParentRollouts: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/rollouts',
      tags: ['projects'],
      description: 'Creates a new Rollout in a given project and location.',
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
        requestId: v.optional(v.string()),
        rolloutId: v.optional(v.string()),
        startingPhaseId: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
            ),
          ),
        ),
        approvalState: v.optional(
          v.pipe(
            v.picklist([
              'APPROVAL_STATE_UNSPECIFIED',
              'NEEDS_APPROVAL',
              'DOES_NOT_NEED_APPROVAL',
              'APPROVED',
              'REJECTED',
            ]),
            v.description('Output only. Approval state of the `Rollout`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        approveTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the `Rollout` was approved.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        controllerRollout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the `Rollout` was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deployEndTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the `Rollout` finished deploying.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deployFailureCause: v.optional(
          v.pipe(
            v.picklist([
              'FAILURE_CAUSE_UNSPECIFIED',
              'CLOUD_BUILD_UNAVAILABLE',
              'EXECUTION_FAILED',
              'DEADLINE_EXCEEDED',
              'RELEASE_FAILED',
              'RELEASE_ABANDONED',
              'VERIFICATION_CONFIG_NOT_FOUND',
              'CLOUD_BUILD_REQUEST_FAILED',
            ]),
            v.description(
              'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deployStartTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the `Rollout` started deploying.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deployingBuild: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the `Rollout` for user purposes. Max length is 255 characters.',
            ),
          ),
        ),
        enqueueTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the `Rollout` was enqueued.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        failureReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Additional information about the rollout failure, if available.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
            ),
          ),
        ),
        metadata: v.optional(MetadataSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
            ),
          ),
        ),
        phases: v.optional(
          v.pipe(
            v.array(PhaseSchema),
            v.description(
              'Output only. The phases that represent the workflows of this `Rollout`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'SUCCEEDED',
              'FAILED',
              'IN_PROGRESS',
              'PENDING_APPROVAL',
              'APPROVAL_REJECTED',
              'PENDING',
              'PENDING_RELEASE',
              'CANCELLING',
              'CANCELLED',
              'HALTED',
            ]),
            v.description('Output only. Current state of the `Rollout`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetId: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The ID of Target to which this `Rollout` is deploying.'),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unique identifier of the `Rollout`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1ParentTargets: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/targets',
      tags: ['projects'],
      description: 'Lists Targets in a given project and location.',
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
    .output(ListTargetsResponseSchema),
  postV1ParentTargets: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/targets',
      tags: ['projects'],
      description: 'Creates a new Target in a given project and location.',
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
        requestId: v.optional(v.string()),
        targetId: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
            ),
          ),
        ),
        anthosCluster: v.optional(AnthosClusterSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time at which the `Target` was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. Description of the `Target`. Max length is 255 characters.'),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
            ),
          ),
        ),
        executionConfigs: v.optional(
          v.pipe(
            v.array(ExecutionConfigSchema),
            v.description(
              'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
            ),
          ),
        ),
        gke: v.optional(GkeClusterSchema),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
            ),
          ),
        ),
        multiTarget: v.optional(MultiTargetSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
            ),
          ),
        ),
        requireApproval: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Optional. Whether or not the `Target` requires approval.'),
          ),
        ),
        run: v.optional(CloudRunLocationSchema),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unique identifier of the `Target`.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Most recent time at which the `Target` was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1/{resource}:getIamPolicy',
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
  postV1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:setIamPolicy',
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
  postV1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:testIamPermissions',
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
  postV1RolloutIgnoreJob: oc
    .route({
      method: 'POST',
      path: '/v1/{rollout}:ignoreJob',
      tags: ['projects'],
      description: 'Ignores the specified Job in a Rollout.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        rollout: v.string(),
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
        jobId: v.optional(
          v.pipe(v.string(), v.description('Required. The job ID for the Job to ignore.')),
        ),
        phaseId: v.optional(
          v.pipe(v.string(), v.description('Required. The phase ID the Job to ignore belongs to.')),
        ),
      }),
    )
    .output(IgnoreJobResponseSchema),
  postV1RolloutRetryJob: oc
    .route({
      method: 'POST',
      path: '/v1/{rollout}:retryJob',
      tags: ['projects'],
      description: 'Retries the specified Job in a Rollout.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        rollout: v.string(),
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
        jobId: v.optional(
          v.pipe(v.string(), v.description('Required. The job ID for the Job to retry.')),
        ),
        phaseId: v.optional(
          v.pipe(v.string(), v.description('Required. The phase ID the Job to retry belongs to.')),
        ),
      }),
    )
    .output(RetryJobResponseSchema),
}
