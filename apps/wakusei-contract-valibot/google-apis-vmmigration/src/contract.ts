import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        datacenterConnector: v.string(),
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
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
            ),
          ),
        ),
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
      v.object({
        group: v.string(),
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
        migratingVm: v.optional(
          v.pipe(v.string(), v.description('The full path name of the MigratingVm to add.')),
        ),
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
      v.object({
        group: v.string(),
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
        migratingVm: v.optional(v.pipe(v.string(), v.description('The MigratingVm to remove.'))),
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
      v.object({
        migratingVm: v.string(),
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
      v.object({
        migratingVm: v.string(),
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
      v.object({
        migratingVm: v.string(),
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
      v.object({
        migratingVm: v.string(),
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
        view: v.optional(v.picklist(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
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
        requestId: v.optional(v.string()),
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
        requestId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description("The target project's description.")),
        ),
        project: v.optional(
          v.pipe(v.string(), v.description('The target project ID (number) or project name.')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last time the target project resource was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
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
  postV1alpha1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:cancel',
      tags: ['projects'],
      description: 'Initiates the cancellation of a running cutover job.',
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
  getV1alpha1ParentCloneJobs: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/cloneJobs',
      tags: ['projects'],
      description: 'Lists CloneJobs of a given migrating VM.',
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
        cloneJobId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        computeEngineTargetDetails: v.optional(ComputeEngineTargetDetailsSchema),
        computeEngineVmDetails: v.optional(TargetVMDetailsSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the clone job was ended.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        error: v.optional(StatusSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the clone.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'PENDING',
              'ACTIVE',
              'FAILED',
              'SUCCEEDED',
              'CANCELLED',
              'CANCELLING',
              'ADAPTING_OS',
            ]),
            v.description('Output only. State of the clone job.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the state was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        steps: v.optional(
          v.pipe(
            v.array(CloneStepSchema),
            v.description('Output only. The clone steps list representing its progress.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetDetails: v.optional(TargetVMDetailsSchema),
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
        cutoverJobId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        computeEngineTargetDetails: v.optional(ComputeEngineTargetDetailsSchema),
        computeEngineVmDetails: v.optional(TargetVMDetailsSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the cutover job had finished.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        error: v.optional(StatusSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the cutover job.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        progress: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The current progress in percentage of the cutover job.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        progressPercent: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The current progress in percentage of the cutover job.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'PENDING',
              'FAILED',
              'SUCCEEDED',
              'CANCELLED',
              'CANCELLING',
              'ACTIVE',
              'ADAPTING_OS',
            ]),
            v.description('Output only. State of the cutover job.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A message providing possible extra details about the current state.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the state was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        steps: v.optional(
          v.pipe(
            v.array(CutoverStepSchema),
            v.description('Output only. The cutover steps list representing its progress.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetDetails: v.optional(TargetVMDetailsSchema),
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
        datacenterConnectorId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        applianceInfrastructureVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        applianceSoftwareVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        availableVersions: v.optional(AvailableUpdatesSchema),
        bucket: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The communication channel between the datacenter connector and Google Cloud.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time the connector was created (as an API call, not when it was actually installed).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        error: v.optional(StatusSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. The connector's name."),
            v.metadata({ readOnly: true }),
          ),
        ),
        registrationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
            ),
          ),
        ),
        serviceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The service account to use in the connector when communicating with the cloud.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'PENDING', 'OFFLINE', 'FAILED', 'ACTIVE']),
            v.description(
              'Output only. State of the DatacenterConnector, as determined by the health checks.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the state was last set.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last time the connector was updated with an API call.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        upgradeStatus: v.optional(UpgradeStatusSchema),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
            ),
          ),
        ),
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
        groupId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The create time timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('User-provided description of the group.')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Display name is a user defined name for this group which can be updated.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The Group name.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The update time timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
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
        view: v.optional(
          v.picklist([
            'MIGRATING_VM_VIEW_UNSPECIFIED',
            'MIGRATING_VM_VIEW_BASIC',
            'MIGRATING_VM_VIEW_FULL',
          ]),
        ),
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
        migratingVmId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        awsSourceVmDetails: v.optional(AwsSourceVmDetailsSchema),
        computeEngineTargetDefaults: v.optional(ComputeEngineTargetDefaultsSchema),
        computeEngineVmDefaults: v.optional(TargetVMDetailsSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        currentSyncInfo: v.optional(ReplicationCycleSchema),
        cutoverForecast: v.optional(CutoverForecastSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description attached to the migrating VM by the user.'),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('The display name attached to the MigratingVm by the user.'),
          ),
        ),
        error: v.optional(StatusSchema),
        group: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('The labels of the migrating VM.'),
          ),
        ),
        lastReplicationCycle: v.optional(ReplicationCycleSchema),
        lastSync: v.optional(ReplicationSyncSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The identifier of the MigratingVm.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        policy: v.optional(SchedulePolicySchema),
        recentCloneJobs: v.optional(
          v.pipe(
            v.array(CloneJobSchema),
            v.description(
              'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        recentCutoverJobs: v.optional(
          v.pipe(
            v.array(CutoverJobSchema),
            v.description(
              'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        sourceVmId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Output only. State of the MigratingVm.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last time the migrating VM state was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetDefaults: v.optional(TargetVMDetailsSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last time the migrating VM resource was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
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
        sourceId: v.optional(v.string()),
        aws: v.optional(AwsSourceDetailsSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The create time timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('User-provided description of the source.')),
        ),
        error: v.optional(StatusSchema),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('The labels of the source.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The Source name.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The update time timestamp.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        vmware: v.optional(VmwareSourceDetailsSchema),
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
        targetProjectId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description("The target project's description.")),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The name of the target project.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        project: v.optional(
          v.pipe(v.string(), v.description('The target project ID (number) or project name.')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The last time the target project resource was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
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
        view: v.optional(v.picklist(['UTILIZATION_REPORT_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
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
        utilizationReportId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The report display name, as assigned by the user.')),
        ),
        error: v.optional(StatusSchema),
        frameEndTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The report unique name.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'SUCCEEDED', 'FAILED']),
            v.description('Output only. Current state of the report.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time the state was last set.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        timeFrame: v.optional(
          v.pipe(
            v.picklist(['TIME_FRAME_UNSPECIFIED', 'WEEK', 'MONTH', 'YEAR']),
            v.description('Time frame of the report.'),
          ),
        ),
        vmCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. Total number of VMs included in the report.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        vms: v.optional(
          v.pipe(
            v.array(VmUtilizationInfoSchema),
            v.description(
              'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
            ),
          ),
        ),
        vmsCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. Total number of VMs included in the report.'),
            v.metadata({ readOnly: true }),
          ),
        ),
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
      v.object({
        source: v.string(),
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
        forceRefresh: v.optional(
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
    .output(FetchInventoryResponseSchema),
}
