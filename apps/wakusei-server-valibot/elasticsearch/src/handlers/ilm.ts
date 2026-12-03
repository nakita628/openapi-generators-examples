import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IlmGetLifecycleLifecycleSchema,
  IlmMoveToStepStepKeySchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLifecycleOperationModeSchema,
  TypesNameSchema,
} from '../components'

export const getIlmPolicyPolicy = os
  .route({
    method: 'GET',
    path: '/_ilm/policy/{policy}',
    tags: ['ilm'],
    summary: 'Get lifecycle policies',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`,`read_ilm`\n',
  })
  .input(
    v.object({
      policy: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IlmGetLifecycleLifecycleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIlmPolicyPolicy = os
  .route({
    method: 'PUT',
    path: '/_ilm/policy/{policy}',
    tags: ['ilm'],
    summary: 'Create or update a lifecycle policy',
    description:
      'If the specified policy exists, it is replaced and the policy version is incremented.\n\nNOTE: Only the latest version of the policy is stored, you cannot revert to previous versions.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage_ilm`\n',
  })
  .input(
    v.object({
      policy: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIlmPolicyPolicy = os
  .route({
    method: 'DELETE',
    path: '/_ilm/policy/{policy}',
    tags: ['ilm'],
    summary: 'Delete a lifecycle policy',
    description:
      'You cannot delete policies that are currently in use. If the policy is being used to manage any indices, the request fails and returns an error.\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`\n',
  })
  .input(
    v.object({
      policy: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIlmPolicy = os
  .route({
    method: 'GET',
    path: '/_ilm/policy',
    tags: ['ilm'],
    summary: 'Get lifecycle policies',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`,`read_ilm`\n',
  })
  .input(
    v.object({
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IlmGetLifecycleLifecycleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIlmStatus = os
  .route({
    method: 'GET',
    path: '/_ilm/status',
    tags: ['ilm'],
    summary: 'Get the ILM status',
    description:
      'Get the current index lifecycle management status.\n\n## Required authorization\n\n* Cluster privileges: `read_ilm`\n',
  })
  .output(v.object({ operation_mode: TypesLifecycleOperationModeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIlmMigrateToDataTiers = os
  .route({
    method: 'POST',
    path: '/_ilm/migrate_to_data_tiers',
    tags: ['ilm'],
    summary: 'Migrate to data tiers routing',
    description:
      'Switch the indices, ILM policies, and legacy, composable, and component templates from using custom node attributes and attribute-based allocation filters to using data tiers.\nOptionally, delete one legacy index template.\nUsing node roles enables ILM to automatically move the indices between data tiers.\n\nMigrating away from custom node attributes routing can be manually performed.\nThis API provides an automated way of performing three out of the four manual steps listed in the migration guide:\n\n1. Stop setting the custom hot attribute on new indices.\n1. Remove custom allocation settings from existing ILM policies.\n1. Replace custom allocation settings from existing indices with the corresponding tier preference.\n\nILM must be stopped before performing the migration.\nUse the stop ILM and get ILM status APIs to wait until the reported operation mode is `STOPPED`.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      dry_run: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      legacy_template_to_delete: v.optional(v.string()),
      node_attribute: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      dry_run: v.boolean(),
      removed_legacy_template: v.pipe(
        v.string(),
        v.description(
          'The name of the legacy index template that was deleted.\nThis information is missing if no legacy index templates were deleted.',
        ),
      ),
      migrated_ilm_policies: v.pipe(
        v.array(v.string()),
        v.description('The ILM policies that were updated.'),
      ),
      migrated_indices: v.pipe(
        TypesIndicesSchema,
        v.description('The indices that were migrated to tier preference routing.'),
      ),
      migrated_legacy_templates: v.pipe(
        v.array(v.string()),
        v.description(
          'The legacy index templates that were updated to not contain custom routing settings for the provided data attribute.',
        ),
      ),
      migrated_composable_templates: v.pipe(
        v.array(v.string()),
        v.description(
          'The composable index templates that were updated to not contain custom routing settings for the provided data attribute.',
        ),
      ),
      migrated_component_templates: v.pipe(
        v.array(v.string()),
        v.description(
          'The component templates that were updated to not contain custom routing settings for the provided data attribute.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIlmMoveIndex = os
  .route({
    method: 'POST',
    path: '/_ilm/move/{index}',
    tags: ['ilm'],
    summary: 'Move to a lifecycle step',
    description:
      'Manually move an index into a specific step in the lifecycle policy and run that step.\n\nWARNING: This operation can result in the loss of data. Manually moving an index into a specific step runs that step even if it has already been performed. This is a potentially destructive action and this should be considered an expert level API.\n\nYou must specify both the current step and the step to be executed in the body of the request.\nThe request will fail if the current step does not match the step currently running for the index\nThis is to prevent the index from being moved from an unexpected step into the next step.\n\nWhen specifying the target (`next_step`) to which the index will be moved, either the name or both the action and name fields are optional.\nIf only the phase is specified, the index will move to the first step of the first action in the target phase.\nIf the phase and action are specified, the index will move to the first step of the specified action in the specified phase.\nOnly actions specified in the ILM policy are considered valid.\nAn index cannot move to a step that is not part of its policy.\n\n## Required authorization\n\n* Index privileges: `manage_ilm`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      current_step: v.pipe(
        IlmMoveToStepStepKeySchema,
        v.description('The step that the index is expected to be in.'),
      ),
      next_step: v.pipe(
        IlmMoveToStepStepKeySchema,
        v.description('The step that you want to run.'),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIlmStart = os
  .route({
    method: 'POST',
    path: '/_ilm/start',
    tags: ['ilm'],
    summary: 'Start the ILM plugin',
    description:
      'Start the index lifecycle management plugin if it is currently stopped.\nILM is started automatically when the cluster is formed.\nRestarting ILM is necessary only when it has been stopped using the stop ILM API.\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`\n',
  })
  .input(
    v.object({
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIlmStop = os
  .route({
    method: 'POST',
    path: '/_ilm/stop',
    tags: ['ilm'],
    summary: 'Stop the ILM plugin',
    description:
      'Halt all lifecycle management operations and stop the index lifecycle management plugin.\nThis is useful when you are performing maintenance on the cluster and need to prevent ILM from performing any actions on your indices.\n\nThe API returns as soon as the stop request has been acknowledged, but the plugin might continue to run until in-progress operations complete and the plugin can be safely stopped.\nUse the get ILM status API to check whether ILM is running.\n\n## Required authorization\n\n* Cluster privileges: `manage_ilm`\n',
  })
  .input(
    v.object({
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
