import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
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
    .output(TargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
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
        allowMissing: z.boolean().exactOptional(),
        etag: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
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
        allowMissing: z.boolean().exactOptional(),
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
          })
          .exactOptional(),
        anthosCluster: AnthosClusterSchema.meta({
          description: 'Information specifying an Anthos Cluster.',
        }).exactOptional(),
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
        gke: GkeClusterSchema.meta({
          description: 'Information specifying a GKE Cluster.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
          })
          .exactOptional(),
        multiTarget: MultiTargetSchema.meta({
          description: 'Information specifying a multiTarget.',
        }).exactOptional(),
        requireApproval: z
          .boolean()
          .meta({ description: 'Optional. Whether or not the `Target` requires approval.' })
          .exactOptional(),
        run: CloudRunLocationSchema.meta({
          description: 'Information specifying a Cloud Run deployment target.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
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
  getV1NameOperations: t.procedure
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
  postV1NameAbandon: t.procedure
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
    .output(AbandonReleaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAdvance: t.procedure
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
        phaseId: z
          .string()
          .meta({ description: 'Required. The phase ID to advance the `Rollout` to.' })
          .exactOptional(),
      }),
    )
    .output(AdvanceRolloutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameApprove: t.procedure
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
        approved: z
          .boolean()
          .meta({ description: 'Required. True = approve; false = reject' })
          .exactOptional(),
      }),
    )
    .output(ApproveRolloutResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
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
  postV1NameTerminate: t.procedure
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
    .output(TerminateJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDeliveryPipelines: t.procedure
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
    .output(ListDeliveryPipelinesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDeliveryPipelines: t.procedure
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
        deliveryPipelineId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy.',
          })
          .exactOptional(),
        condition: PipelineConditionSchema.meta({
          description: 'Output only. Information around the state of the Delivery Pipeline.',
          readOnly: true,
        }).exactOptional(),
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
        serialPipeline: SerialPipelineSchema.meta({
          description:
            'SerialPipeline defines a sequential set of stages for a `DeliveryPipeline`.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentJobRuns: t.procedure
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
    .output(ListJobRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentReleases: t.procedure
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
    .output(ListReleasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentReleases: t.procedure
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
        releaseId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
        condition: ReleaseConditionSchema.meta({
          description: 'Output only. Information around the state of the Release.',
          readOnly: true,
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the `Release` was created.',
            readOnly: true,
          })
          .exactOptional(),
        deliveryPipelineSnapshot: DeliveryPipelineSchema.meta({
          description:
            'Output only. Snapshot of the parent pipeline taken at release creation time.',
          readOnly: true,
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRollouts: t.procedure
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
    .output(ListRolloutsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentRollouts: t.procedure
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
        requestId: z.string().exactOptional(),
        rolloutId: z.string().exactOptional(),
        startingPhaseId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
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
        metadata: MetadataSchema.meta({
          description: 'Output only. Metadata contains information about the rollout.',
          readOnly: true,
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentTargets: t.procedure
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
    .output(ListTargetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTargets: t.procedure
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
        requestId: z.string().exactOptional(),
        targetId: z.string().exactOptional(),
        validateOnly: z.boolean().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. User annotations. These attributes can only be set and used by the user, and not by Google Cloud Deploy. See https://google.aip.dev/128#annotations for more details such as format and size limitations.',
          })
          .exactOptional(),
        anthosCluster: AnthosClusterSchema.meta({
          description: 'Information specifying an Anthos Cluster.',
        }).exactOptional(),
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
        gke: GkeClusterSchema.meta({
          description: 'Information specifying a GKE Cluster.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. Labels are attributes that can be set and used by both the user and by Google Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.',
          })
          .exactOptional(),
        multiTarget: MultiTargetSchema.meta({
          description: 'Information specifying a multiTarget.',
        }).exactOptional(),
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
        run: CloudRunLocationSchema.meta({
          description: 'Information specifying a Cloud Run deployment target.',
        }).exactOptional(),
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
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
        resource: z.string(),
        'options.requestedPolicyVersion': z.int().exactOptional(),
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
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
        resource: z.string(),
        policy: PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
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
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RolloutIgnoreJob: t.procedure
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
        rollout: z.string(),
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
    .output(IgnoreJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RolloutRetryJob: t.procedure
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
        rollout: z.string(),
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
    .output(RetryJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
