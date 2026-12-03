import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postV1alpha1DatacenterConnectorUpgradeAppliance = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{datacenterConnector}:upgradeAppliance',
    tags: ['projects'],
    description:
      'Upgrades the appliance relate to this DatacenterConnector to the in-place updateable version.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      datacenterConnector: type('string'),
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
      'requestId?': type('string').describe(
        'A request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes after the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1GroupAddGroupMigration = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{group}:addGroupMigration',
    tags: ['projects'],
    description: 'Adds a MigratingVm to a Group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      group: type('string'),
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
      'migratingVm?': type('string').describe('The full path name of the MigratingVm to add.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1GroupRemoveGroupMigration = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{group}:removeGroupMigration',
    tags: ['projects'],
    description: 'Removes a MigratingVm from a Group.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      group: type('string'),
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
      'migratingVm?': type('string').describe('The MigratingVm to remove.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1MigratingVmFinalizeMigration = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{migratingVm}:finalizeMigration',
    tags: ['projects'],
    description:
      'Marks a migration as completed, deleting migration resources that are no longer being used. Only applicable after cutover is done.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      migratingVm: type('string'),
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

export const postV1alpha1MigratingVmPauseMigration = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{migratingVm}:pauseMigration',
    tags: ['projects'],
    description:
      'Pauses a migration for a VM. If cycle tasks are running they will be cancelled, preserving source task data. Further replication cycles will not be triggered while the VM is paused.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      migratingVm: type('string'),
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

export const postV1alpha1MigratingVmResumeMigration = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{migratingVm}:resumeMigration',
    tags: ['projects'],
    description:
      'Resumes a migration for a VM. When called on a paused migration, will start the process of uploading data and creating snapshots; when called on a completed cut-over migration, will update the migration to active state and start the process of uploading data and creating snapshots.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      migratingVm: type('string'),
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

export const postV1alpha1MigratingVmStartMigration = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{migratingVm}:startMigration',
    tags: ['projects'],
    description:
      'Starts migration for a VM. Starts the process of uploading data and creating snapshots, in replication cycles scheduled by the policy.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      migratingVm: type('string'),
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

export const getV1alpha1Name = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}',
    tags: ['projects'],
    description:
      'Gets details of a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
      'view?': type("'UTILIZATION_REPORT_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'"),
    }),
  )
  .output(TargetProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1alpha1Name = os
  .route({
    method: 'DELETE',
    path: '/v1alpha1/{name}',
    tags: ['projects'],
    description:
      'Deletes a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
      'requestId?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1alpha1Name = os
  .route({
    method: 'PATCH',
    path: '/v1alpha1/{name}',
    tags: ['projects'],
    description:
      'Updates the parameters of a single TargetProject. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
      'requestId?': type('string'),
      'updateMask?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
      ),
      'description?': type('string').describe("The target project's description."),
      'project?': type('string').describe('The target project ID (number) or project name.'),
      'updateTime?': type('string').describe(
        'Output only. The last time the target project resource was updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}/locations',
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

export const getV1alpha1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}/operations',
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

export const postV1alpha1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:cancel',
    tags: ['projects'],
    description: 'Initiates the cancellation of a running cutover job.',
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

export const getV1alpha1ParentCloneJobs = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/cloneJobs',
    tags: ['projects'],
    description: 'Lists CloneJobs of a given migrating VM.',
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
  .output(ListCloneJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentCloneJobs = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/cloneJobs',
    tags: ['projects'],
    description: 'Initiates a Clone of a specific migrating VM.',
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
      'cloneJobId?': type('string'),
      'requestId?': type('string'),
      'computeEngineTargetDetails?': ComputeEngineTargetDetailsSchema,
      'computeEngineVmDetails?': TargetVMDetailsSchema,
      'createTime?': type('string').describe(
        'Output only. The time the clone job was created (as an API call, not when it was actually created in the target).',
      ),
      'endTime?': type('string').describe('Output only. The time the clone job was ended.'),
      'error?': StatusSchema,
      'name?': type('string').describe('Output only. The name of the clone.'),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'PENDING' | 'ACTIVE' | 'FAILED' | 'SUCCEEDED' | 'CANCELLED' | 'CANCELLING' | 'ADAPTING_OS'",
      ).describe('Output only. State of the clone job.'),
      'stateTime?': type('string').describe('Output only. The time the state was last updated.'),
      'steps?': type(CloneStepSchema)
        .array()
        .describe('Output only. The clone steps list representing its progress.'),
      'targetDetails?': TargetVMDetailsSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentCutoverJobs = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/cutoverJobs',
    tags: ['projects'],
    description: 'Lists CutoverJobs of a given migrating VM.',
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
  .output(ListCutoverJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentCutoverJobs = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/cutoverJobs',
    tags: ['projects'],
    description:
      'Initiates a Cutover of a specific migrating VM. The returned LRO is completed when the cutover job resource is created and the job is initiated.',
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
      'cutoverJobId?': type('string'),
      'requestId?': type('string'),
      'computeEngineTargetDetails?': ComputeEngineTargetDetailsSchema,
      'computeEngineVmDetails?': TargetVMDetailsSchema,
      'createTime?': type('string').describe(
        'Output only. The time the cutover job was created (as an API call, not when it was actually created in the target).',
      ),
      'endTime?': type('string').describe('Output only. The time the cutover job had finished.'),
      'error?': StatusSchema,
      'name?': type('string').describe('Output only. The name of the cutover job.'),
      'progress?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The current progress in percentage of the cutover job.',
      ),
      'progressPercent?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Output only. The current progress in percentage of the cutover job.'),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'PENDING' | 'FAILED' | 'SUCCEEDED' | 'CANCELLED' | 'CANCELLING' | 'ACTIVE' | 'ADAPTING_OS'",
      ).describe('Output only. State of the cutover job.'),
      'stateMessage?': type('string').describe(
        'Output only. A message providing possible extra details about the current state.',
      ),
      'stateTime?': type('string').describe('Output only. The time the state was last updated.'),
      'steps?': type(CutoverStepSchema)
        .array()
        .describe('Output only. The cutover steps list representing its progress.'),
      'targetDetails?': TargetVMDetailsSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentDatacenterConnectors = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/datacenterConnectors',
    tags: ['projects'],
    description: 'Lists DatacenterConnectors in a given Source.',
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
  .output(ListDatacenterConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentDatacenterConnectors = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/datacenterConnectors',
    tags: ['projects'],
    description: 'Creates a new DatacenterConnector in a given Source.',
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
      'datacenterConnectorId?': type('string'),
      'requestId?': type('string'),
      'applianceInfrastructureVersion?': type('string').describe(
        'Output only. Appliance OVA version. This is the OVA which is manually installed by the user and contains the infrastructure for the automatically updatable components on the appliance.',
      ),
      'applianceSoftwareVersion?': type('string').describe(
        'Output only. Appliance last installed update bundle version. This is the version of the automatically updatable components on the appliance.',
      ),
      'availableVersions?': AvailableUpdatesSchema,
      'bucket?': type('string').describe(
        'Output only. The communication channel between the datacenter connector and Google Cloud.',
      ),
      'createTime?': type('string').describe(
        'Output only. The time the connector was created (as an API call, not when it was actually installed).',
      ),
      'error?': StatusSchema,
      'name?': type('string').describe("Output only. The connector's name."),
      'registrationId?': type('string').describe(
        'Immutable. A unique key for this connector. This key is internal to the OVA connector and is supplied with its creation during the registration process and can not be modified.',
      ),
      'serviceAccount?': type('string').describe(
        'The service account to use in the connector when communicating with the cloud.',
      ),
      'state?': type("'STATE_UNSPECIFIED' | 'PENDING' | 'OFFLINE' | 'FAILED' | 'ACTIVE'").describe(
        'Output only. State of the DatacenterConnector, as determined by the health checks.',
      ),
      'stateTime?': type('string').describe('Output only. The time the state was last set.'),
      'updateTime?': type('string').describe(
        'Output only. The last time the connector was updated with an API call.',
      ),
      'upgradeStatus?': UpgradeStatusSchema,
      'version?': type('string').describe(
        'The version running in the DatacenterConnector. This is supplied by the OVA connector during the registration process and can not be modified.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentGroups = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/groups',
    tags: ['projects'],
    description: 'Lists Groups in a given project and location.',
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
  .output(ListGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentGroups = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/groups',
    tags: ['projects'],
    description: 'Creates a new Group in a given project and location.',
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
      'groupId?': type('string'),
      'requestId?': type('string'),
      'createTime?': type('string').describe('Output only. The create time timestamp.'),
      'description?': type('string').describe('User-provided description of the group.'),
      'displayName?': type('string').describe(
        'Display name is a user defined name for this group which can be updated.',
      ),
      'name?': type('string').describe('Output only. The Group name.'),
      'updateTime?': type('string').describe('Output only. The update time timestamp.'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentMigratingVms = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/migratingVms',
    tags: ['projects'],
    description: 'Lists MigratingVms in a given Source.',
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
      'view?': type(
        "'MIGRATING_VM_VIEW_UNSPECIFIED' | 'MIGRATING_VM_VIEW_BASIC' | 'MIGRATING_VM_VIEW_FULL'",
      ),
    }),
  )
  .output(ListMigratingVmsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentMigratingVms = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/migratingVms',
    tags: ['projects'],
    description: 'Creates a new MigratingVm in a given Source.',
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
      'migratingVmId?': type('string'),
      'requestId?': type('string'),
      'awsSourceVmDetails?': AwsSourceVmDetailsSchema,
      'computeEngineTargetDefaults?': ComputeEngineTargetDefaultsSchema,
      'computeEngineVmDefaults?': TargetVMDetailsSchema,
      'createTime?': type('string').describe(
        'Output only. The time the migrating VM was created (this refers to this resource and not to the time it was installed in the source).',
      ),
      'currentSyncInfo?': ReplicationCycleSchema,
      'cutoverForecast?': CutoverForecastSchema,
      'description?': type('string').describe(
        'The description attached to the migrating VM by the user.',
      ),
      'displayName?': type('string').describe(
        'The display name attached to the MigratingVm by the user.',
      ),
      'error?': StatusSchema,
      'group?': type('string').describe(
        'Output only. The group this migrating vm is included in, if any. The group is represented by the full path of the appropriate Group resource.',
      ),
      'labels?': type({ '[string]': 'string' }).describe('The labels of the migrating VM.'),
      'lastReplicationCycle?': ReplicationCycleSchema,
      'lastSync?': ReplicationSyncSchema,
      'name?': type('string').describe('Output only. The identifier of the MigratingVm.'),
      'policy?': SchedulePolicySchema,
      'recentCloneJobs?': type(CloneJobSchema)
        .array()
        .describe(
          'Output only. The recent clone jobs performed on the migrating VM. This field holds the vm\'s last completed clone job and the vm\'s running clone job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        ),
      'recentCutoverJobs?': type(CutoverJobSchema)
        .array()
        .describe(
          'Output only. The recent cutover jobs performed on the migrating VM. This field holds the vm\'s last completed cutover job and the vm\'s running cutover job, if one exists. Note: To have this field populated you need to explicitly request it via the "view" parameter of the Get/List request.',
        ),
      'sourceVmId?': type('string').describe(
        "The unique ID of the VM in the source. The VM's name in vSphere can be changed, so this is not the VM's name but rather its moRef id. This id is of the form vm-.",
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'PENDING' | 'READY' | 'FIRST_SYNC' | 'ACTIVE' | 'CUTTING_OVER' | 'CUTOVER' | 'FINAL_SYNC' | 'PAUSED' | 'FINALIZING' | 'FINALIZED' | 'ERROR'",
      ).describe('Output only. State of the MigratingVm.'),
      'stateTime?': type('string').describe(
        'Output only. The last time the migrating VM state was updated.',
      ),
      'targetDefaults?': TargetVMDetailsSchema,
      'updateTime?': type('string').describe(
        'Output only. The last time the migrating VM resource was updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentReplicationCycles = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/replicationCycles',
    tags: ['projects'],
    description: 'Lists ReplicationCycles in a given MigratingVM.',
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
  .output(ListReplicationCyclesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentSources = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/sources',
    tags: ['projects'],
    description: 'Lists Sources in a given project and location.',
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
  .output(ListSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentSources = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/sources',
    tags: ['projects'],
    description: 'Creates a new Source in a given project and location.',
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
      'sourceId?': type('string'),
      'aws?': AwsSourceDetailsSchema,
      'createTime?': type('string').describe('Output only. The create time timestamp.'),
      'description?': type('string').describe('User-provided description of the source.'),
      'error?': StatusSchema,
      'labels?': type({ '[string]': 'string' }).describe('The labels of the source.'),
      'name?': type('string').describe('Output only. The Source name.'),
      'updateTime?': type('string').describe('Output only. The update time timestamp.'),
      'vmware?': VmwareSourceDetailsSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentTargetProjects = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/targetProjects',
    tags: ['projects'],
    description:
      'Lists TargetProjects in a given project. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
  .output(ListTargetProjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentTargetProjects = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/targetProjects',
    tags: ['projects'],
    description:
      'Creates a new TargetProject in a given project. NOTE: TargetProject is a global resource; hence the only supported value for location is `global`.',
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
      'targetProjectId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time this target project resource was created (not related to when the Compute Engine project it points to was created).',
      ),
      'description?': type('string').describe("The target project's description."),
      'name?': type('string').describe('Output only. The name of the target project.'),
      'project?': type('string').describe('The target project ID (number) or project name.'),
      'updateTime?': type('string').describe(
        'Output only. The last time the target project resource was updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentUtilizationReports = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/utilizationReports',
    tags: ['projects'],
    description: 'Lists Utilization Reports of the given Source.',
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
      'view?': type("'UTILIZATION_REPORT_VIEW_UNSPECIFIED' | 'BASIC' | 'FULL'"),
    }),
  )
  .output(ListUtilizationReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentUtilizationReports = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/utilizationReports',
    tags: ['projects'],
    description: 'Creates a new UtilizationReport.',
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
      'utilizationReportId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time the report was created (this refers to the time of the request, not the time the report creation completed).',
      ),
      'displayName?': type('string').describe('The report display name, as assigned by the user.'),
      'error?': StatusSchema,
      'frameEndTime?': type('string').describe(
        'Output only. The point in time when the time frame ends. Notice that the time frame is counted backwards. For instance if the "frame_end_time" value is 2021/01/20 and the time frame is WEEK then the report covers the week between 2021/01/20 and 2021/01/14.',
      ),
      'name?': type('string').describe('Output only. The report unique name.'),
      'state?': type("'STATE_UNSPECIFIED' | 'CREATING' | 'SUCCEEDED' | 'FAILED'").describe(
        'Output only. Current state of the report.',
      ),
      'stateTime?': type('string').describe('Output only. The time the state was last set.'),
      'timeFrame?': type("'TIME_FRAME_UNSPECIFIED' | 'WEEK' | 'MONTH' | 'YEAR'").describe(
        'Time frame of the report.',
      ),
      'vmCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. Total number of VMs included in the report.',
      ),
      'vms?': type(VmUtilizationInfoSchema)
        .array()
        .describe(
          'List of utilization information per VM. When sent as part of the request, the "vm_id" field is used in order to specify which VMs to include in the report. In that case all other fields are ignored.',
        ),
      'vmsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. Total number of VMs included in the report.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1SourceFetchInventory = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{source}:fetchInventory',
    tags: ['projects'],
    description:
      "List remote source's inventory of VMs. The remote source is the onprem vCenter (remote in the sense it's not in Compute Engine). The inventory describes the list of existing VMs in that source. Note that this operation lists the VMs on the remote source, as opposed to listing the MigratingVms resources in the vmmigration service.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      source: type('string'),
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
      'forceRefresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(FetchInventoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
