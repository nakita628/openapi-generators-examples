import { oc } from '@orpc/contract'
import * as z from 'zod'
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
        allowMissing: z.stringbool().exactOptional(),
        etag: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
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
        allowMissing: z.stringbool().exactOptional(),
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
          })
          .exactOptional(),
        anthosCluster: AnthosClusterSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the `Target` was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Optional. Description of the `Target`. Max length is 255 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        executionConfigs: z
          .array(ExecutionConfigSchema)
          .meta({
            description:
              'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
          })
          .exactOptional(),
        gke: GkeClusterSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
          })
          .exactOptional(),
        multiTarget: MultiTargetSchema.exactOptional(),
        requireApproval: z
          .boolean()
          .meta({ description: 'Optional. Whether or not the `Target` requires approval.' })
          .exactOptional(),
        run: CloudRunLocationSchema.exactOptional(),
        targetId: z
          .string()
          .meta({ description: 'Output only. Resource id of the `Target`.', readOnly: true })
          .exactOptional(),
        uid: z
          .string()
          .meta({ description: 'Output only. Unique identifier of the `Target`.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Most recent time at which the `Target` was updated.',
            readOnly: true,
          })
          .exactOptional(),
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
  postV1NameAbandon: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:abandon',
      tags: ['projects'],
      description: 'Abandons a Release in the Delivery Pipeline.',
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
        phaseId: z
          .string()
          .meta({ description: 'Required. The phase ID to advance the `Rollout` to.' })
          .exactOptional(),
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
        approved: z
          .boolean()
          .meta({ description: 'Required. True = approve; false = reject' })
          .exactOptional(),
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
  postV1NameTerminate: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:terminate',
      tags: ['projects'],
      description: 'Terminates a Job Run in a given project and location.',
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
        deliveryPipelineId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
          })
          .exactOptional(),
        condition: PipelineConditionSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the pipeline was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the `DeliveryPipeline`. Max length is 255 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Optional. Name of the `DeliveryPipeline`. Format is projects/{project}/ locations/{location}/deliveryPipelines/a-z{0,62}.',
          })
          .exactOptional(),
        serialPipeline: SerialPipelineSchema.exactOptional(),
        suspended: z
          .boolean()
          .meta({
            description:
              'When suspended, no new releases or rollouts can be created, but in-progress ones will complete.',
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description: 'Output only. Unique identifier of the `DeliveryPipeline`.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Most recent time at which the pipeline was updated.',
            readOnly: true,
          })
          .exactOptional(),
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
        releaseId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        abandoned: z
          .boolean()
          .meta({
            description: 'Output only. Indicates whether this is an abandoned release.',
            readOnly: true,
          })
          .exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
          })
          .exactOptional(),
        buildArtifacts: z
          .array(BuildArtifactSchema)
          .meta({ description: 'List of artifacts to pass through to Skaffold command.' })
          .exactOptional(),
        condition: ReleaseConditionSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the `Release` was created.',
            readOnly: true,
          })
          .exactOptional(),
        deliveryPipelineSnapshot: DeliveryPipelineSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the `Release`. Max length is 255 characters.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Optional. Name of the `Release`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/a-z{0,62}.',
          })
          .exactOptional(),
        renderEndTime: z
          .string()
          .meta({ description: 'Output only. Time at which the render completed.', readOnly: true })
          .exactOptional(),
        renderStartTime: z
          .string()
          .meta({ description: 'Output only. Time at which the render began.', readOnly: true })
          .exactOptional(),
        renderState: z
          .enum(['RENDER_STATE_UNSPECIFIED', 'SUCCEEDED', 'FAILED', 'IN_PROGRESS'])
          .meta({
            description: 'Output only. Current state of the render operation.',
            readOnly: true,
          })
          .exactOptional(),
        skaffoldConfigPath: z
          .string()
          .meta({ description: 'Filepath of the Skaffold config inside of the config URI.' })
          .exactOptional(),
        skaffoldConfigUri: z
          .string()
          .meta({
            description: 'Cloud Storage URI of tar.gz archive containing Skaffold configuration.',
          })
          .exactOptional(),
        skaffoldVersion: z
          .string()
          .meta({
            description:
              'The Skaffold version to use when operating on this release, such as "1.20.0". Not all versions are valid; Google Cloud Deploy supports a specific set of versions. If unset, the most recent supported Skaffold version will be used.',
          })
          .exactOptional(),
        targetArtifacts: z
          .record(z.string(), TargetArtifactSchema)
          .meta({
            description:
              'Output only. Map from target ID to the target artifacts created during the render operation.',
            readOnly: true,
          })
          .exactOptional(),
        targetRenders: z
          .record(z.string(), TargetRenderSchema)
          .meta({
            description:
              'Output only. Map from target ID to details of the render operation for that target.',
            readOnly: true,
          })
          .exactOptional(),
        targetSnapshots: z
          .array(TargetSchema)
          .meta({
            description: 'Output only. Snapshot of the targets taken at release creation time.',
            readOnly: true,
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({ description: 'Output only. Unique identifier of the `Release`.', readOnly: true })
          .exactOptional(),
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
        requestId: z.string().exactOptional(),
        rolloutId: z.string().exactOptional(),
        startingPhaseId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
          })
          .exactOptional(),
        approvalState: z
          .enum([
            'APPROVAL_STATE_UNSPECIFIED',
            'NEEDS_APPROVAL',
            'DOES_NOT_NEED_APPROVAL',
            'APPROVED',
            'REJECTED',
          ])
          .meta({ description: 'Output only. Approval state of the `Rollout`.', readOnly: true })
          .exactOptional(),
        approveTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the `Rollout` was approved.',
            readOnly: true,
          })
          .exactOptional(),
        controllerRollout: z
          .string()
          .meta({
            description:
              'Output only. Name of the `ControllerRollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the `Rollout` was created.',
            readOnly: true,
          })
          .exactOptional(),
        deployEndTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the `Rollout` finished deploying.',
            readOnly: true,
          })
          .exactOptional(),
        deployFailureCause: z
          .enum([
            'FAILURE_CAUSE_UNSPECIFIED',
            'CLOUD_BUILD_UNAVAILABLE',
            'EXECUTION_FAILED',
            'DEADLINE_EXCEEDED',
            'RELEASE_FAILED',
            'RELEASE_ABANDONED',
            'VERIFICATION_CONFIG_NOT_FOUND',
            'CLOUD_BUILD_REQUEST_FAILED',
          ])
          .meta({
            description:
              'Output only. The reason this rollout failed. This will always be unspecified while the rollout is in progress.',
            readOnly: true,
          })
          .exactOptional(),
        deployStartTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the `Rollout` started deploying.',
            readOnly: true,
          })
          .exactOptional(),
        deployingBuild: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the Cloud Build `Build` object that is used to deploy the Rollout. Format is `projects/{project}/locations/{location}/builds/{build}`.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Description of the `Rollout` for user purposes. Max length is 255 characters.',
          })
          .exactOptional(),
        enqueueTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the `Rollout` was enqueued.',
            readOnly: true,
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        failureReason: z
          .string()
          .meta({
            description:
              'Output only. Additional information about the rollout failure, if available.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
          })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Optional. Name of the `Rollout`. Format is projects/{project}/ locations/{location}/deliveryPipelines/{deliveryPipeline}/ releases/{release}/rollouts/a-z{0,62}.',
          })
          .exactOptional(),
        phases: z
          .array(PhaseSchema)
          .meta({
            description: 'Output only. The phases that represent the workflows of this `Rollout`.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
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
          ])
          .meta({ description: 'Output only. Current state of the `Rollout`.', readOnly: true })
          .exactOptional(),
        targetId: z
          .string()
          .meta({ description: 'Required. The ID of Target to which this `Rollout` is deploying.' })
          .exactOptional(),
        uid: z
          .string()
          .meta({ description: 'Output only. Unique identifier of the `Rollout`.', readOnly: true })
          .exactOptional(),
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
        requestId: z.string().exactOptional(),
        targetId: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
          })
          .exactOptional(),
        anthosCluster: AnthosClusterSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the `Target` was created.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Optional. Description of the `Target`. Max length is 255 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Optional. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.',
          })
          .exactOptional(),
        executionConfigs: z
          .array(ExecutionConfigSchema)
          .meta({
            description:
              'Configurations for all execution that relates to this `Target`. Each `ExecutionEnvironmentUsage` value may only be used in a single configuration; using the same value multiple times is an error. When one or more configurations are specified, they must include the `RENDER` and `DEPLOY` `ExecutionEnvironmentUsage` values. When no configurations are specified, execution will use the default specified in `DefaultPool`.',
          })
          .exactOptional(),
        gke: GkeClusterSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
          })
          .exactOptional(),
        multiTarget: MultiTargetSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Optional. Name of the `Target`. Format is projects/{project}/locations/{location}/targets/a-z{0,62}.',
          })
          .exactOptional(),
        requireApproval: z
          .boolean()
          .meta({ description: 'Optional. Whether or not the `Target` requires approval.' })
          .exactOptional(),
        run: CloudRunLocationSchema.exactOptional(),
        uid: z
          .string()
          .meta({ description: 'Output only. Unique identifier of the `Target`.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Most recent time at which the `Target` was updated.',
            readOnly: true,
          })
          .exactOptional(),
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
  postV1RolloutIgnoreJob: oc
    .route({
      method: 'POST',
      path: '/v1/{rollout}:ignoreJob',
      tags: ['projects'],
      description: 'Ignores the specified Job in a Rollout.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        rollout: z.string(),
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
        jobId: z
          .string()
          .meta({ description: 'Required. The job ID for the Job to ignore.' })
          .exactOptional(),
        phaseId: z
          .string()
          .meta({ description: 'Required. The phase ID the Job to ignore belongs to.' })
          .exactOptional(),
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
      z.object({
        rollout: z.string(),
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
        jobId: z
          .string()
          .meta({ description: 'Required. The job ID for the Job to retry.' })
          .exactOptional(),
        phaseId: z
          .string()
          .meta({ description: 'Required. The phase ID the Job to retry belongs to.' })
          .exactOptional(),
      }),
    )
    .output(RetryJobResponseSchema),
}
