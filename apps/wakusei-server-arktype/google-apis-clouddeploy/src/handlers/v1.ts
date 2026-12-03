import { os } from '@orpc/server'
import { type } from 'arktype'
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
} from '../components'

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Gets details of a single Target.',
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
  .output(TargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Deletes a single Target.',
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
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'etag?': type('string'),
      'requestId?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Updates the parameters of a single Target.',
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
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'requestId?': type('string'),
      'updateMask?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      ),
      'anthosCluster?': AnthosClusterSchema,
      'createTime?': type('string').describe(
        'Output only. Time at which the `Target` was created.',
      ),
      'description?': type('string').describe(
        'Optional. Description of the `Target`. Max length is 255 characters.',
      ),
      'etag?': type('string').describe(
        'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      ),
      'executionConfigs?': type(ExecutionConfigSchema)
        .array()
        .describe(
          'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
        ),
      'gke?': GkeClusterSchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      ),
      'multiTarget?': MultiTargetSchema,
      'requireApproval?': type('boolean').describe(
        'Optional. Whether or not the `Target` requires approval.',
      ),
      'run?': CloudRunLocationSchema,
      'targetId?': type('string').describe('Output only. Resource id of the `Target`.'),
      'uid?': type('string').describe('Output only. Unique identifier of the `Target`.'),
      'updateTime?': type('string').describe(
        'Output only. Most recent time at which the `Target` was updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1/{name}/locations',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1/{name}/operations',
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

export const postV1NameAbandon = os
  .route({
    method: 'POST',
    path: '/v1/{name}:abandon',
    tags: ['projects'],
    description: 'Abandons a Release in the Delivery Pipeline.',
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
  .output(AbandonReleaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameAdvance = os
  .route({
    method: 'POST',
    path: '/v1/{name}:advance',
    tags: ['projects'],
    description: 'Advances a Rollout in a given project and location.',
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
      'phaseId?': type('string').describe('Required. The phase ID to advance the `Rollout` to.'),
    }),
  )
  .output(AdvanceRolloutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameApprove = os
  .route({
    method: 'POST',
    path: '/v1/{name}:approve',
    tags: ['projects'],
    description: 'Approves a Rollout.',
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
      'approved?': type('boolean').describe('Required. True = approve; false = reject'),
    }),
  )
  .output(ApproveRolloutResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1/{name}:cancel',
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

export const postV1NameTerminate = os
  .route({
    method: 'POST',
    path: '/v1/{name}:terminate',
    tags: ['projects'],
    description: 'Terminates a Job Run in a given project and location.',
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
  .output(TerminateJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentDeliveryPipelines = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/deliveryPipelines',
    tags: ['projects'],
    description: 'Lists DeliveryPipelines in a given project and location.',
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
  .output(ListDeliveryPipelinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDeliveryPipelines = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/deliveryPipelines',
    tags: ['projects'],
    description: 'Creates a new DeliveryPipeline in a given project and location.',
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
      'deliveryPipelineId?': type('string'),
      'requestId?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
      ),
      'condition?': PipelineConditionSchema,
      'createTime?': type('string').describe(
        'Output only. Time at which the pipeline was created.',
      ),
      'description?': type('string').describe(
        'Description of the `DeliveryPipeline`. Max length is 255 characters.',
      ),
      'etag?': type('string').describe(
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      ),
      'name?': type('string').describe(
        'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
      ),
      'serialPipeline?': SerialPipelineSchema,
      'suspended?': type('boolean').describe(
        'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
      ),
      'uid?': type('string').describe('Output only. Unique identifier of the `DeliveryPipeline`.'),
      'updateTime?': type('string').describe(
        'Output only. Most recent time at which the pipeline was updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentJobRuns = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/jobRuns',
    tags: ['projects'],
    description: 'Lists JobRuns in a given project and location.',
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
  .output(ListJobRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentReleases = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/releases',
    tags: ['projects'],
    description: 'Lists Releases in a given project and location.',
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
  .output(ListReleasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentReleases = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/releases',
    tags: ['projects'],
    description: 'Creates a new Release in a given project and location.',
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
      'releaseId?': type('string'),
      'requestId?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'abandoned?': type('boolean').describe(
        'Output only. Indicates whether this is an abandoned release.',
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      ),
      'buildArtifacts?': type(BuildArtifactSchema)
        .array()
        .describe('List of artifacts to pass through to Skaffold command.'),
      'condition?': ReleaseConditionSchema,
      'createTime?': type('string').describe(
        'Output only. Time at which the `Release` was created.',
      ),
      'deliveryPipelineSnapshot?': DeliveryPipelineSchema,
      'description?': type('string').describe(
        'Description of the `Release`. Max length is 255 characters.',
      ),
      'etag?': type('string').describe(
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      ),
      'name?': type('string').describe(
        'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
      ),
      'renderEndTime?': type('string').describe('Output only. Time at which the render completed.'),
      'renderStartTime?': type('string').describe('Output only. Time at which the render began.'),
      'renderState?': type(
        "'RENDER_STATE_UNSPECIFIED' | 'SUCCEEDED' | 'FAILED' | 'IN_PROGRESS'",
      ).describe('Output only. Current state of the render operation.'),
      'skaffoldConfigPath?': type('string').describe(
        'Filepath of the Skaffold config inside of the config URI.',
      ),
      'skaffoldConfigUri?': type('string').describe(
        'Cloud Storage URI of tar.gz archive containing Skaffold configuration.',
      ),
      'skaffoldVersion?': type('string').describe(
        'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
      ),
      'targetArtifacts?': type({ '[string]': TargetArtifactSchema }).describe(
        'Output only. Map from target ID to the target artifacts created during the render operation.',
      ),
      'targetRenders?': type({ '[string]': TargetRenderSchema }).describe(
        'Output only. Map from target ID to details of the render operation for that target.',
      ),
      'targetSnapshots?': type(TargetSchema)
        .array()
        .describe('Output only. Snapshot of the targets taken at release creation time.'),
      'uid?': type('string').describe('Output only. Unique identifier of the `Release`.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentRollouts = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/rollouts',
    tags: ['projects'],
    description: 'Lists Rollouts in a given project and location.',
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
  .output(ListRolloutsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentRollouts = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/rollouts',
    tags: ['projects'],
    description: 'Creates a new Rollout in a given project and location.',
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
      'requestId?': type('string'),
      'rolloutId?': type('string'),
      'startingPhaseId?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      ),
      'approvalState?': type(
        "'APPROVAL_STATE_UNSPECIFIED' | 'NEEDS_APPROVAL' | 'DOES_NOT_NEED_APPROVAL' | 'APPROVED' | 'REJECTED'",
      ).describe('Output only. Approval state of the `Rollout`.'),
      'approveTime?': type('string').describe(
        'Output only. Time at which the `Rollout` was approved.',
      ),
      'controllerRollout?': type('string').describe(
        'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
      ),
      'createTime?': type('string').describe(
        'Output only. Time at which the `Rollout` was created.',
      ),
      'deployEndTime?': type('string').describe(
        'Output only. Time at which the `Rollout` finished deploying.',
      ),
      'deployFailureCause?': type(
        "'FAILURE_CAUSE_UNSPECIFIED' | 'CLOUD_BUILD_UNAVAILABLE' | 'EXECUTION_FAILED' | 'DEADLINE_EXCEEDED' | 'RELEASE_FAILED' | 'RELEASE_ABANDONED' | 'VERIFICATION_CONFIG_NOT_FOUND' | 'CLOUD_BUILD_REQUEST_FAILED'",
      ).describe(
        'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
      ),
      'deployStartTime?': type('string').describe(
        'Output only. Time at which the `Rollout` started deploying.',
      ),
      'deployingBuild?': type('string').describe(
        'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
      ),
      'description?': type('string').describe(
        'Description of the `Rollout` for user purposes. Max length is 255 characters.',
      ),
      'enqueueTime?': type('string').describe(
        'Output only. Time at which the `Rollout` was enqueued.',
      ),
      'etag?': type('string').describe(
        'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      ),
      'failureReason?': type('string').describe(
        'Output only. Additional information about the rollout failure, if available.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      ),
      'metadata?': MetadataSchema,
      'name?': type('string').describe(
        'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
      ),
      'phases?': type(PhaseSchema)
        .array()
        .describe('Output only. The phases that represent the workflows of this `Rollout`.'),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'SUCCEEDED' | 'FAILED' | 'IN_PROGRESS' | 'PENDING_APPROVAL' | 'APPROVAL_REJECTED' | 'PENDING' | 'PENDING_RELEASE' | 'CANCELLING' | 'CANCELLED' | 'HALTED'",
      ).describe('Output only. Current state of the `Rollout`.'),
      'targetId?': type('string').describe(
        'Required. The ID of Target to which this `Rollout` is deploying.',
      ),
      'uid?': type('string').describe('Output only. Unique identifier of the `Rollout`.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentTargets = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/targets',
    tags: ['projects'],
    description: 'Lists Targets in a given project and location.',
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
  .output(ListTargetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentTargets = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/targets',
    tags: ['projects'],
    description: 'Creates a new Target in a given project and location.',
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
      'requestId?': type('string'),
      'targetId?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
      ),
      'anthosCluster?': AnthosClusterSchema,
      'createTime?': type('string').describe(
        'Output only. Time at which the `Target` was created.',
      ),
      'description?': type('string').describe(
        'Optional. Description of the `Target`. Max length is 255 characters.',
      ),
      'etag?': type('string').describe(
        'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
      ),
      'executionConfigs?': type(ExecutionConfigSchema)
        .array()
        .describe(
          'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
        ),
      'gke?': GkeClusterSchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
      ),
      'multiTarget?': MultiTargetSchema,
      'name?': type('string').describe(
        'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
      ),
      'requireApproval?': type('boolean').describe(
        'Optional. Whether or not the `Target` requires approval.',
      ),
      'run?': CloudRunLocationSchema,
      'uid?': type('string').describe('Output only. Unique identifier of the `Target`.'),
      'updateTime?': type('string').describe(
        'Output only. Most recent time at which the `Target` was updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1/{resource}:getIamPolicy',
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

export const postV1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:setIamPolicy',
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

export const postV1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1/{resource}:testIamPermissions',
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

export const postV1RolloutIgnoreJob = os
  .route({
    method: 'POST',
    path: '/v1/{rollout}:ignoreJob',
    tags: ['projects'],
    description: 'Ignores the specified Job in a Rollout.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      rollout: type('string'),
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
      'jobId?': type('string').describe('Required. The job ID for the Job to ignore.'),
      'phaseId?': type('string').describe('Required. The phase ID the Job to ignore belongs to.'),
    }),
  )
  .output(IgnoreJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RolloutRetryJob = os
  .route({
    method: 'POST',
    path: '/v1/{rollout}:retryJob',
    tags: ['projects'],
    description: 'Retries the specified Job in a Rollout.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      rollout: type('string'),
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
      'jobId?': type('string').describe('Required. The job ID for the Job to retry.'),
      'phaseId?': type('string').describe('Required. The phase ID the Job to retry belongs to.'),
    }),
  )
  .output(RetryJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
