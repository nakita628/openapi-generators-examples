import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SlmTypesConfigurationSchema,
  SlmTypesRetentionSchema,
  SlmTypesSnapshotLifecycleSchema,
  SlmTypesSnapshotPolicyStatsSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesLifecycleOperationModeSchema,
  TypesNameSchema,
  TypesNamesSchema,
  WatcherTypesCronExpressionSchema,
} from '../components'

export const getSlmPolicyPolicyId = os
  .route({
    method: 'GET',
    path: '/_slm/policy/{policy_id}',
    tags: ['slm'],
    summary: 'Get policy information',
    description:
      'Get snapshot lifecycle policy definitions and information about the latest snapshot attempts.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
  })
  .input(
    type({
      policy_id: TypesNamesSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
    }),
  )
  .output(type({ '[string]': SlmTypesSnapshotLifecycleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSlmPolicyPolicyId = os
  .route({
    method: 'PUT',
    path: '/_slm/policy/{policy_id}',
    tags: ['slm'],
    summary: 'Create or update a policy',
    description:
      'Create or update a snapshot lifecycle policy.\nIf the policy already exists, this request increments the policy version.\nOnly the latest version of a policy is stored.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_slm`\n',
  })
  .input(
    type({
      policy_id: TypesNameSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
      'config?': SlmTypesConfigurationSchema.describe(
        'Configuration for each snapshot created by the policy.',
      ),
      'name?': TypesNameSchema.describe(
        'Name automatically assigned to each snapshot created by the policy. Date math is supported. To prevent conflicting snapshot names, a UUID is automatically appended to each snapshot name.',
      ),
      'repository?': type('string').describe(
        'Repository used to store snapshots created by this policy. This repository must exist prior to the policy’s creation. You can create a repository using the snapshot repository API.',
      ),
      'retention?': SlmTypesRetentionSchema.describe(
        'Retention rules used to retain and delete snapshots created by the policy.',
      ),
      'schedule?': WatcherTypesCronExpressionSchema.describe(
        'Periodic or absolute schedule at which the policy creates snapshots. SLM applies schedule changes immediately.',
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSlmPolicyPolicyId = os
  .route({
    method: 'DELETE',
    path: '/_slm/policy/{policy_id}',
    tags: ['slm'],
    summary: 'Delete a policy',
    description:
      'Delete a snapshot lifecycle policy definition.\nThis operation prevents any future snapshots from being taken but does not cancel in-progress snapshots or remove previously-taken snapshots.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
  })
  .input(
    type({
      policy_id: TypesNameSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSlmPolicyPolicyIdExecute = os
  .route({
    method: 'PUT',
    path: '/_slm/policy/{policy_id}/_execute',
    tags: ['slm'],
    summary: 'Run a policy',
    description:
      'Immediately create a snapshot according to the snapshot lifecycle policy without waiting for the scheduled time.\nThe snapshot policy is normally applied according to its schedule, but you might want to manually run a policy before performing an upgrade or other maintenance.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
  })
  .input(
    type({
      policy_id: TypesNameSchema,
      'master_timeout?': TypesDurationSchema,
      'timeout?': TypesDurationSchema,
    }),
  )
  .output(type({ snapshot_name: TypesNameSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSlmExecuteRetention = os
  .route({
    method: 'POST',
    path: '/_slm/_execute_retention',
    tags: ['slm'],
    summary: 'Run a retention policy',
    description:
      'Manually apply the retention policy to force immediate removal of snapshots that are expired according to the snapshot lifecycle policy retention rules.\nThe retention policy is normally applied according to its schedule.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
  })
  .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlmPolicy = os
  .route({
    method: 'GET',
    path: '/_slm/policy',
    tags: ['slm'],
    summary: 'Get policy information',
    description:
      'Get snapshot lifecycle policy definitions and information about the latest snapshot attempts.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
  })
  .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
  .output(type({ '[string]': SlmTypesSnapshotLifecycleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlmStats = os
  .route({
    method: 'GET',
    path: '/_slm/stats',
    tags: ['slm'],
    summary: 'Get snapshot lifecycle management statistics',
    description:
      'Get global and policy-level statistics about actions taken by snapshot lifecycle management.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
  })
  .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
  .output(
    type({
      retention_deletion_time: TypesDurationSchema,
      retention_deletion_time_millis: TypesDurationValueUnitMillisSchema,
      retention_failed: 'number',
      retention_runs: 'number',
      retention_timed_out: 'number',
      total_snapshots_deleted: 'number',
      total_snapshot_deletion_failures: 'number',
      total_snapshots_failed: 'number',
      total_snapshots_taken: 'number',
      policy_stats: type(SlmTypesSnapshotPolicyStatsSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSlmStatus = os
  .route({
    method: 'GET',
    path: '/_slm/status',
    tags: ['slm'],
    summary: 'Get the snapshot lifecycle management status',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `read_slm`\n',
  })
  .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
  .output(type({ operation_mode: TypesLifecycleOperationModeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSlmStart = os
  .route({
    method: 'POST',
    path: '/_slm/start',
    tags: ['slm'],
    summary: 'Start snapshot lifecycle management',
    description:
      'Snapshot lifecycle management (SLM) starts automatically when a cluster is formed.\nManually starting SLM is necessary only if it has been stopped using the stop SLM API.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
  })
  .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSlmStop = os
  .route({
    method: 'POST',
    path: '/_slm/stop',
    tags: ['slm'],
    summary: 'Stop snapshot lifecycle management',
    description:
      'Stop all snapshot lifecycle management (SLM) operations and the SLM plugin.\nThis API is useful when you are performing maintenance on a cluster and need to prevent SLM from performing any actions on your data streams or indices.\nStopping SLM does not stop any snapshots that are in progress.\nYou can manually trigger snapshots with the run snapshot lifecycle policy API even if SLM is stopped.\n\nThe API returns a response as soon as the request is acknowledged, but the plugin might continue to run until in-progress operations complete and it can be safely stopped.\nUse the get snapshot lifecycle management status API to see if SLM is running.\n\n## Required authorization\n\n* Cluster privileges: `manage_slm`\n',
  })
  .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
