import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AvailableUpdatesSchema,
  AwsSourceDetailsSchema,
  AwsSourceVmDetailsSchema,
  CloneJobSchema,
  CloneStepSchema,
  ComputeEngineTargetDefaultsSchema,
  ComputeEngineTargetDetailsSchema,
  CutoverForecastSchema,
  CutoverJobSchema,
  CutoverStepSchema,
  FetchInventoryResponseSchema,
  ListCloneJobsResponseSchema,
  ListCutoverJobsResponseSchema,
  ListDatacenterConnectorsResponseSchema,
  ListGroupsResponseSchema,
  ListLocationsResponseSchema,
  ListMigratingVmsResponseSchema,
  ListOperationsResponseSchema,
  ListReplicationCyclesResponseSchema,
  ListSourcesResponseSchema,
  ListTargetProjectsResponseSchema,
  ListUtilizationReportsResponseSchema,
  OperationSchema,
  ReplicationCycleSchema,
  ReplicationSyncSchema,
  SchedulePolicySchema,
  StatusSchema,
  TargetProjectSchema,
  TargetVMDetailsSchema,
  UpgradeStatusSchema,
  VmUtilizationInfoSchema,
  VmwareSourceDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const v1alpha1Router = t.router({
  postV1alpha1DatacenterConnectorUpgradeAppliance: t.procedure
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
        datacenterConnector: z.string(),
        requestId: z
          .string()
          .meta({
            description:
              'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1GroupAddGroupMigration: t.procedure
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
        group: z.string(),
        migratingVm: z
          .string()
          .meta({ description: 'The full path name of the MigratingVm to add.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1GroupRemoveGroupMigration: t.procedure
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
        group: z.string(),
        migratingVm: z.string().meta({ description: 'The MigratingVm to remove.' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1MigratingVmFinalizeMigration: t.procedure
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
        migratingVm: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1MigratingVmPauseMigration: t.procedure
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
        migratingVm: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1MigratingVmResumeMigration: t.procedure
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
        migratingVm: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1MigratingVmStartMigration: t.procedure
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
        migratingVm: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1Name: t.procedure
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
        view: z.enum(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(TargetProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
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
        requestId: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1Name: t.procedure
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
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: "The target project's description." })
          .exactOptional(),
        project: z
          .string()
          .meta({ description: 'The target project ID (number) or project name.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last time the target project resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameLocations: t.procedure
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
  getV1alpha1NameOperations: t.procedure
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
  postV1alpha1NameCancel: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentCloneJobs: t.procedure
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
    .output(ListCloneJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentCloneJobs: t.procedure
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
        cloneJobId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        computeEngineTargetDetails: ComputeEngineTargetDetailsSchema.meta({
          description: 'Output only. Details of the target VM in Compute Engine.',
          readOnly: true,
        }).exactOptional(),
        computeEngineVmDetails: TargetVMDetailsSchema.meta({
          description:
            'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
          readOnly: true,
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
            readOnly: true,
          })
          .exactOptional(),
        endTime: z
          .string()
          .meta({ description: 'Output only. The time the clone job was ended.', readOnly: true })
          .exactOptional(),
        error: StatusSchema.meta({
          description:
            "Output only. Provides details for the errors that led to the Clone Job's state.",
          readOnly: true,
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The name of the clone.', readOnly: true })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'PENDING',
            'ACTIVE',
            'FAILED',
            'SUCCEEDED',
            'CANCELLED',
            'CANCELLING',
            'ADAPTING_OS',
          ])
          .meta({ description: 'Output only. State of the clone job.', readOnly: true })
          .exactOptional(),
        stateTime: z
          .string()
          .meta({
            description: 'Output only. The time the state was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        steps: z
          .array(CloneStepSchema)
          .meta({
            description: 'Output only. The clone steps list representing its progress.',
            readOnly: true,
          })
          .exactOptional(),
        targetDetails: TargetVMDetailsSchema.meta({
          description:
            'Output only. Details of the VM to create as the target of this clone job. Deprecated: Use compute_engine_target_details instead.',
          readOnly: true,
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentCutoverJobs: t.procedure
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
    .output(ListCutoverJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentCutoverJobs: t.procedure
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
        cutoverJobId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        computeEngineTargetDetails: ComputeEngineTargetDetailsSchema.meta({
          description: 'Output only. Details of the target VM in Compute Engine.',
          readOnly: true,
        }).exactOptional(),
        computeEngineVmDetails: TargetVMDetailsSchema.meta({
          description:
            'Output only. Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_details instead.',
          readOnly: true,
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
            readOnly: true,
          })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description: 'Output only. The time the cutover job had finished.',
            readOnly: true,
          })
          .exactOptional(),
        error: StatusSchema.meta({
          description:
            "Output only. Provides details for the errors that led to the Cutover Job's state.",
          readOnly: true,
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The name of the cutover job.', readOnly: true })
          .exactOptional(),
        progress: z
          .int32()
          .meta({
            description: 'Output only. The current progress in percentage of the cutover job.',
            readOnly: true,
          })
          .exactOptional(),
        progressPercent: z
          .int32()
          .meta({
            description: 'Output only. The current progress in percentage of the cutover job.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'PENDING',
            'FAILED',
            'SUCCEEDED',
            'CANCELLED',
            'CANCELLING',
            'ACTIVE',
            'ADAPTING_OS',
          ])
          .meta({ description: 'Output only. State of the cutover job.', readOnly: true })
          .exactOptional(),
        stateMessage: z
          .string()
          .meta({
            description:
              'Output only. A message providing possible extra details about the current state.',
            readOnly: true,
          })
          .exactOptional(),
        stateTime: z
          .string()
          .meta({
            description: 'Output only. The time the state was last updated.',
            readOnly: true,
          })
          .exactOptional(),
        steps: z
          .array(CutoverStepSchema)
          .meta({
            description: 'Output only. The cutover steps list representing its progress.',
            readOnly: true,
          })
          .exactOptional(),
        targetDetails: TargetVMDetailsSchema.meta({
          description:
            'Output only. Details of the VM to create as the target of this cutover job. Deprecated: Use compute_engine_target_details instead.',
          readOnly: true,
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentDatacenterConnectors: t.procedure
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
    .output(ListDatacenterConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentDatacenterConnectors: t.procedure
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
        datacenterConnectorId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        applianceInfrastructureVersion: z
          .string()
          .meta({
            description:
              'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
            readOnly: true,
          })
          .exactOptional(),
        applianceSoftwareVersion: z
          .string()
          .meta({
            description:
              'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
            readOnly: true,
          })
          .exactOptional(),
        availableVersions: AvailableUpdatesSchema.meta({
          description: 'Output only. The available versions for updating this appliance.',
          readOnly: true,
        }).exactOptional(),
        bucket: z
          .string()
          .meta({
            description:
              'Output only. The communication channel between the datacenter connector and Google Cloud.',
            readOnly: true,
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time the connector was created (as an API call, not when it was actually installed).',
            readOnly: true,
          })
          .exactOptional(),
        error: StatusSchema.meta({
          description:
            'Output only. Provides details on the state of the Datacenter Connector in case of an error.',
          readOnly: true,
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: "Output only. The connector's name.", readOnly: true })
          .exactOptional(),
        registrationId: z
          .string()
          .meta({
            description:
              'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
          })
          .exactOptional(),
        serviceAccount: z
          .string()
          .meta({
            description:
              'The service account to use in the connector when communicating with the cloud.',
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'PENDING', 'OFFLINE', 'FAILED', 'ACTIVE'])
          .meta({
            description:
              'Output only. State of the DatacenterConnector, as determined by the health checks.',
            readOnly: true,
          })
          .exactOptional(),
        stateTime: z
          .string()
          .meta({ description: 'Output only. The time the state was last set.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last time the connector was updated with an API call.',
            readOnly: true,
          })
          .exactOptional(),
        upgradeStatus: UpgradeStatusSchema.meta({
          description: 'Output only. The status of the current / last upgradeAppliance operation.',
          readOnly: true,
        }).exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentGroups: t.procedure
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
    .output(ListGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentGroups: t.procedure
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
        groupId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The create time timestamp.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'User-provided description of the group.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description: 'Display name is a user defined name for this group which can be updated.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The Group name.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The update time timestamp.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentMigratingVms: t.procedure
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
        view: z
          .enum([
            'MIGRATING_VM_VIEW_UNSPECIFIED',
            'MIGRATING_VM_VIEW_BASIC',
            'MIGRATING_VM_VIEW_FULL',
          ])
          .exactOptional(),
      }),
    )
    .output(ListMigratingVmsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentMigratingVms: t.procedure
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
        migratingVmId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        awsSourceVmDetails: AwsSourceVmDetailsSchema.meta({
          description: 'Output only. Details of the VM from an AWS source.',
          readOnly: true,
        }).exactOptional(),
        computeEngineTargetDefaults: ComputeEngineTargetDefaultsSchema.meta({
          description: 'Details of the target VM in Compute Engine.',
        }).exactOptional(),
        computeEngineVmDefaults: TargetVMDetailsSchema.meta({
          description:
            'Details of the VM in Compute Engine. Deprecated: Use compute_engine_target_defaults instead.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
            readOnly: true,
          })
          .exactOptional(),
        currentSyncInfo: ReplicationCycleSchema.meta({
          description: 'Output only. Details of the current running replication cycle.',
          readOnly: true,
        }).exactOptional(),
        cutoverForecast: CutoverForecastSchema.meta({
          description:
            'Output only. Provides details of future CutoverJobs of a MigratingVm. Set to empty when cutover forecast is unavailable.',
          readOnly: true,
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description attached to the migrating VM by the user.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name attached to the MigratingVm by the user.' })
          .exactOptional(),
        error: StatusSchema.meta({
          description:
            'Output only. Provides details on the state of the Migrating VM in case of an error in replication.',
          readOnly: true,
        }).exactOptional(),
        group: z
          .string()
          .meta({
            description:
              'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'The labels of the migrating VM.' })
          .exactOptional(),
        lastReplicationCycle: ReplicationCycleSchema.meta({
          description:
            'Output only. Details of the last replication cycle. This will be updated whenever a replication cycle is finished and is not to be confused with last_sync which is only updated on successful replication cycles.',
          readOnly: true,
        }).exactOptional(),
        lastSync: ReplicationSyncSchema.meta({
          description:
            'Output only. The most updated snapshot created time in the source that finished replication.',
          readOnly: true,
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The identifier of the MigratingVm.', readOnly: true })
          .exactOptional(),
        policy: SchedulePolicySchema.meta({
          description: 'The replication schedule policy.',
        }).exactOptional(),
        recentCloneJobs: z
          .array(CloneJobSchema)
          .meta({
            description:
              'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
            readOnly: true,
          })
          .exactOptional(),
        recentCutoverJobs: z
          .array(CutoverJobSchema)
          .meta({
            description:
              'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
            readOnly: true,
          })
          .exactOptional(),
        sourceVmId: z
          .string()
          .meta({
            description:
              "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'PENDING',
            'READY',
            'FIRST_SYNC',
            'ACTIVE',
            'CUTTING_OVER',
            'CUTOVER',
            'FINAL_SYNC',
            'PAUSED',
            'FINALIZING',
            'FINALIZED',
            'ERROR',
          ])
          .meta({ description: 'Output only. State of the MigratingVm.', readOnly: true })
          .exactOptional(),
        stateTime: z
          .string()
          .meta({
            description: 'Output only. The last time the migrating VM state was updated.',
            readOnly: true,
          })
          .exactOptional(),
        targetDefaults: TargetVMDetailsSchema.meta({
          description:
            'The default configuration of the target VM that will be created in Google Cloud as a result of the migration. Deprecated: Use compute_engine_target_defaults instead.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last time the migrating VM resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentReplicationCycles: t.procedure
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
    .output(ListReplicationCyclesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentSources: t.procedure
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
    .output(ListSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentSources: t.procedure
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
        sourceId: z.string().exactOptional(),
        aws: AwsSourceDetailsSchema.meta({
          description: 'AWS type source details.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The create time timestamp.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'User-provided description of the source.' })
          .exactOptional(),
        error: StatusSchema.meta({
          description:
            'Output only. Provides details on the state of the Source in case of an error.',
          readOnly: true,
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'The labels of the source.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The Source name.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The update time timestamp.', readOnly: true })
          .exactOptional(),
        vmware: VmwareSourceDetailsSchema.meta({
          description: 'Vmware type source details.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentTargetProjects: t.procedure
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
    .output(ListTargetProjectsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentTargetProjects: t.procedure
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
        targetProjectId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: "The target project's description." })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The name of the target project.', readOnly: true })
          .exactOptional(),
        project: z
          .string()
          .meta({ description: 'The target project ID (number) or project name.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last time the target project resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentUtilizationReports: t.procedure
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
        view: z.enum(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(ListUtilizationReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentUtilizationReports: t.procedure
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
        utilizationReportId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The report display name, as assigned by the user.' })
          .exactOptional(),
        error: StatusSchema.meta({
          description:
            'Output only. Provides details on the state of the report in case of an error.',
          readOnly: true,
        }).exactOptional(),
        frameEndTime: z
          .string()
          .meta({
            description:
              'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The report unique name.', readOnly: true })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'CREATING', 'SUCCEEDED', 'FAILED'])
          .meta({ description: 'Output only. Current state of the report.', readOnly: true })
          .exactOptional(),
        stateTime: z
          .string()
          .meta({ description: 'Output only. The time the state was last set.', readOnly: true })
          .exactOptional(),
        timeFrame: z
          .enum(['TIME_FRAME_UNSPECIFIED', 'WEEK', 'MONTH', 'YEAR'])
          .meta({ description: 'Time frame of the report.' })
          .exactOptional(),
        vmCount: z
          .int32()
          .meta({
            description: 'Output only. Total number of VMs included in the report.',
            readOnly: true,
          })
          .exactOptional(),
        vms: z
          .array(VmUtilizationInfoSchema)
          .meta({
            description:
              'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
          })
          .exactOptional(),
        vmsCount: z
          .int32()
          .meta({
            description: 'Output only. Total number of VMs included in the report.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1SourceFetchInventory: t.procedure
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
        source: z.string(),
        forceRefresh: z.boolean().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(FetchInventoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
