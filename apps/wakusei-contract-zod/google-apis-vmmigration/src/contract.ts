import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV1alpha1DatacenterConnectorUpgradeAppliance: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{datacenterConnector}:upgradeAppliance',
      tags: ['projects'],
      description:
        'Upgrades the appliance relate to this DatacenterConnector to the in-place updateable version.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        datacenterConnector: z.string(),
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
        requestId: z
          .string()
          .meta({
            description:
              'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1alpha1GroupAddGroupMigration: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{group}:addGroupMigration',
      tags: ['projects'],
      description: 'Adds a MigratingVm to a Group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        group: z.string(),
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
        migratingVm: z
          .string()
          .meta({ description: 'The full path name of the MigratingVm to add.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1alpha1GroupRemoveGroupMigration: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{group}:removeGroupMigration',
      tags: ['projects'],
      description: 'Removes a MigratingVm from a Group.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        group: z.string(),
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
        migratingVm: z.string().meta({ description: 'The MigratingVm to remove.' }).exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1alpha1MigratingVmFinalizeMigration: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{migratingVm}:finalizeMigration',
      tags: ['projects'],
      description:
        'Marks a migration as completed, deleting migration resources that are no longer being used. Only applicable after cutover is done.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        migratingVm: z.string(),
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
  postV1alpha1MigratingVmPauseMigration: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{migratingVm}:pauseMigration',
      tags: ['projects'],
      description:
        'Pauses a migration for a VM. If cycle tasks are running they will be cancelled, preserving source task data. Further replication cycles will not be triggered while the VM is paused.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        migratingVm: z.string(),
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
  postV1alpha1MigratingVmResumeMigration: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{migratingVm}:resumeMigration',
      tags: ['projects'],
      description:
        'Resumes a migration for a VM. When called on a paused migration, will start the process of uploading data and creating snapshots; when called on a completed cut-over migration, will update the migration to active state and start the process of uploading data and creating snapshots.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        migratingVm: z.string(),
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
  postV1alpha1MigratingVmStartMigration: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{migratingVm}:startMigration',
      tags: ['projects'],
      description:
        'Starts migration for a VM. Starts the process of uploading data and creating snapshots, in replication cycles scheduled by the policy.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        migratingVm: z.string(),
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
  getV1alpha1Name: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description:
        'Gets details of a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
        view: z.enum(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(TargetProjectSchema),
  deleteV1alpha1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description:
        'Deletes a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
        requestId: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1alpha1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description:
        'Updates the parameters of a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
    .output(OperationSchema),
  getV1alpha1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}/locations',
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
  getV1alpha1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}/operations',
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
  postV1alpha1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:cancel',
      tags: ['projects'],
      description: 'Initiates the cancellation of a running cutover job.',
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
  getV1alpha1ParentCloneJobs: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/cloneJobs',
      tags: ['projects'],
      description: 'Lists CloneJobs of a given migrating VM.',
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
    .output(ListCloneJobsResponseSchema),
  postV1alpha1ParentCloneJobs: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/cloneJobs',
      tags: ['projects'],
      description: 'Initiates a Clone of a specific migrating VM.',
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
        cloneJobId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        computeEngineTargetDetails: ComputeEngineTargetDetailsSchema.exactOptional(),
        computeEngineVmDetails: TargetVMDetailsSchema.exactOptional(),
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
        error: StatusSchema.exactOptional(),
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
        targetDetails: TargetVMDetailsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentCutoverJobs: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/cutoverJobs',
      tags: ['projects'],
      description: 'Lists CutoverJobs of a given migrating VM.',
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
    .output(ListCutoverJobsResponseSchema),
  postV1alpha1ParentCutoverJobs: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/cutoverJobs',
      tags: ['projects'],
      description:
        'Initiates a Cutover of a specific migrating VM. The returned LRO is completed when the cutover job resource is created and the job is initiated.',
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
        cutoverJobId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        computeEngineTargetDetails: ComputeEngineTargetDetailsSchema.exactOptional(),
        computeEngineVmDetails: TargetVMDetailsSchema.exactOptional(),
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
        error: StatusSchema.exactOptional(),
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
        targetDetails: TargetVMDetailsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentDatacenterConnectors: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/datacenterConnectors',
      tags: ['projects'],
      description: 'Lists DatacenterConnectors in a given Source.',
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
    .output(ListDatacenterConnectorsResponseSchema),
  postV1alpha1ParentDatacenterConnectors: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/datacenterConnectors',
      tags: ['projects'],
      description: 'Creates a new DatacenterConnector in a given Source.',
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
        availableVersions: AvailableUpdatesSchema.exactOptional(),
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
        error: StatusSchema.exactOptional(),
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
        upgradeStatus: UpgradeStatusSchema.exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentGroups: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/groups',
      tags: ['projects'],
      description: 'Lists Groups in a given project and location.',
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
    .output(ListGroupsResponseSchema),
  postV1alpha1ParentGroups: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/groups',
      tags: ['projects'],
      description: 'Creates a new Group in a given project and location.',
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
    .output(OperationSchema),
  getV1alpha1ParentMigratingVms: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/migratingVms',
      tags: ['projects'],
      description: 'Lists MigratingVms in a given Source.',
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
        view: z
          .enum([
            'MIGRATING_VM_VIEW_UNSPECIFIED',
            'MIGRATING_VM_VIEW_BASIC',
            'MIGRATING_VM_VIEW_FULL',
          ])
          .exactOptional(),
      }),
    )
    .output(ListMigratingVmsResponseSchema),
  postV1alpha1ParentMigratingVms: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/migratingVms',
      tags: ['projects'],
      description: 'Creates a new MigratingVm in a given Source.',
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
        migratingVmId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        awsSourceVmDetails: AwsSourceVmDetailsSchema.exactOptional(),
        computeEngineTargetDefaults: ComputeEngineTargetDefaultsSchema.exactOptional(),
        computeEngineVmDefaults: TargetVMDetailsSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
            readOnly: true,
          })
          .exactOptional(),
        currentSyncInfo: ReplicationCycleSchema.exactOptional(),
        cutoverForecast: CutoverForecastSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description attached to the migrating VM by the user.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name attached to the MigratingVm by the user.' })
          .exactOptional(),
        error: StatusSchema.exactOptional(),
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
        lastReplicationCycle: ReplicationCycleSchema.exactOptional(),
        lastSync: ReplicationSyncSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The identifier of the MigratingVm.', readOnly: true })
          .exactOptional(),
        policy: SchedulePolicySchema.exactOptional(),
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
        targetDefaults: TargetVMDetailsSchema.exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The last time the migrating VM resource was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentReplicationCycles: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/replicationCycles',
      tags: ['projects'],
      description: 'Lists ReplicationCycles in a given MigratingVM.',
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
    .output(ListReplicationCyclesResponseSchema),
  getV1alpha1ParentSources: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/sources',
      tags: ['projects'],
      description: 'Lists Sources in a given project and location.',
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
    .output(ListSourcesResponseSchema),
  postV1alpha1ParentSources: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/sources',
      tags: ['projects'],
      description: 'Creates a new Source in a given project and location.',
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
        sourceId: z.string().exactOptional(),
        aws: AwsSourceDetailsSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The create time timestamp.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'User-provided description of the source.' })
          .exactOptional(),
        error: StatusSchema.exactOptional(),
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
        vmware: VmwareSourceDetailsSchema.exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentTargetProjects: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/targetProjects',
      tags: ['projects'],
      description:
        'Lists TargetProjects in a given project. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
    .output(ListTargetProjectsResponseSchema),
  postV1alpha1ParentTargetProjects: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/targetProjects',
      tags: ['projects'],
      description:
        'Creates a new TargetProject in a given project. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
    .output(OperationSchema),
  getV1alpha1ParentUtilizationReports: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/utilizationReports',
      tags: ['projects'],
      description: 'Lists Utilization Reports of the given Source.',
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
        view: z.enum(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(ListUtilizationReportsResponseSchema),
  postV1alpha1ParentUtilizationReports: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/utilizationReports',
      tags: ['projects'],
      description: 'Creates a new UtilizationReport.',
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
        error: StatusSchema.exactOptional(),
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
    .output(OperationSchema),
  getV1alpha1SourceFetchInventory: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{source}:fetchInventory',
      tags: ['projects'],
      description:
        "List remote source's inventory of VMs. The remote source is the onprem vCenter (remote in the sense it's not in Compute Engine). The inventory describes the list of existing VMs in that source. Note that this operation lists the VMs on the remote source, as opposed to listing the MigratingVms resources in the vmmigration service.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        source: z.string(),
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
        forceRefresh: z.stringbool().exactOptional(),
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
    .output(FetchInventoryResponseSchema),
}
