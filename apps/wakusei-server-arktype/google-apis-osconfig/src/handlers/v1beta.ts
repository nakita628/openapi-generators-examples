import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssignmentSchema,
  EffectiveGuestPolicySchema,
  EmptySchema,
  GuestPolicySchema,
  ListGuestPoliciesResponseSchema,
  ListPatchDeploymentsResponseSchema,
  ListPatchJobInstanceDetailsResponseSchema,
  ListPatchJobsResponseSchema,
  OneTimeScheduleSchema,
  PackageRepositorySchema,
  PackageSchema,
  PatchConfigSchema,
  PatchDeploymentSchema,
  PatchInstanceFilterSchema,
  PatchJobSchema,
  PatchRolloutSchema,
  RecurringScheduleSchema,
  SoftwareRecipeSchema,
} from '../components'

export const postV1betaInstanceLookupEffectiveGuestPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta/{instance}:lookupEffectiveGuestPolicy',
    tags: ['projects'],
    description:
      'Lookup the effective guest policy that applies to a VM instance. This lookup merges all policies that are assigned to the instance ancestry.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      instance: type('string'),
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
      'osArchitecture?': type('string').describe(
        'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
      ),
      'osShortName?': type('string').describe(
        'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
      ),
      'osVersion?': type('string').describe(
        'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
      ),
    }),
  )
  .output(EffectiveGuestPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaName = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description:
      'Get the patch job. This can be used to track the progress of an ongoing patch job or review the details of completed jobs.',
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
  .output(PatchJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1betaName = os
  .route({
    method: 'DELETE',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Delete an OS Config patch deployment.',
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

export const patchV1betaName = os
  .route({
    method: 'PATCH',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Update an OS Config patch deployment.',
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
      'updateMask?': type('string'),
      'createTime?': type('string').describe(
        'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      ),
      'description?': type('string').describe(
        'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
      ),
      'duration?': type('string').describe(
        'Optional. Duration of the patch. After the duration ends, the patch times out.',
      ),
      'instanceFilter?': PatchInstanceFilterSchema,
      'lastExecuteTime?': type('string').describe(
        'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      ),
      'oneTimeSchedule?': OneTimeScheduleSchema,
      'patchConfig?': PatchConfigSchema,
      'recurringSchedule?': RecurringScheduleSchema,
      'rollout?': PatchRolloutSchema,
      'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'PAUSED'").describe(
        'Output only. Current state of the patch deployment.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      ),
    }),
  )
  .output(PatchDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaNameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta/{name}:cancel',
    tags: ['projects'],
    description:
      'Cancel a patch job. The patch job must be active. Canceled patch jobs cannot be restarted.',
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
  .output(PatchJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaNamePause = os
  .route({
    method: 'POST',
    path: '/v1beta/{name}:pause',
    tags: ['projects'],
    description:
      'Change state of patch deployment to "PAUSED". Patch deployment in paused state doesn\'t generate patch jobs.',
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
  .output(PatchDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaNameResume = os
  .route({
    method: 'POST',
    path: '/v1beta/{name}:resume',
    tags: ['projects'],
    description:
      'Change state of patch deployment back to "ACTIVE". Patch deployment in active state continues to generate patch jobs.',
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
  .output(PatchDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentGuestPolicies = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/guestPolicies',
    tags: ['projects'],
    description: 'Get a page of OS Config guest policies.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListGuestPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentGuestPolicies = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/guestPolicies',
    tags: ['projects'],
    description: 'Create an OS Config guest policy.',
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
      'guestPolicyId?': type('string'),
      'assignment?': AssignmentSchema,
      'createTime?': type('string').describe('Output only. Time this guest policy was created.'),
      'description?': type('string').describe(
        'Description of the guest policy. Length of the description is limited to 1024 characters.',
      ),
      'etag?': type('string').describe(
        "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
      ),
      'name?': type('string').describe(
        'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
      ),
      'packageRepositories?': type(PackageRepositorySchema)
        .array()
        .describe(
          'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
        ),
      'packages?': type(PackageSchema)
        .array()
        .describe('The software packages to be managed by this policy.'),
      'recipes?': type(SoftwareRecipeSchema)
        .array()
        .describe('A list of Recipes to install on the VM instance.'),
      'updateTime?': type('string').describe(
        'Output only. Last time this guest policy was updated.',
      ),
    }),
  )
  .output(GuestPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentInstanceDetails = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/instanceDetails',
    tags: ['projects'],
    description: 'Get a list of instance details for a given patch job.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListPatchJobInstanceDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentPatchDeployments = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/patchDeployments',
    tags: ['projects'],
    description: 'Get a page of OS Config patch deployments.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListPatchDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentPatchDeployments = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/patchDeployments',
    tags: ['projects'],
    description: 'Create an OS Config patch deployment.',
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
      'patchDeploymentId?': type('string'),
      'createTime?': type('string').describe(
        'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      ),
      'description?': type('string').describe(
        'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
      ),
      'duration?': type('string').describe(
        'Optional. Duration of the patch. After the duration ends, the patch times out.',
      ),
      'instanceFilter?': PatchInstanceFilterSchema,
      'lastExecuteTime?': type('string').describe(
        'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      ),
      'name?': type('string').describe(
        'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
      ),
      'oneTimeSchedule?': OneTimeScheduleSchema,
      'patchConfig?': PatchConfigSchema,
      'recurringSchedule?': RecurringScheduleSchema,
      'rollout?': PatchRolloutSchema,
      'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'PAUSED'").describe(
        'Output only. Current state of the patch deployment.',
      ),
      'updateTime?': type('string').describe(
        'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
      ),
    }),
  )
  .output(PatchDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentPatchJobs = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/patchJobs',
    tags: ['projects'],
    description: 'Get a list of patch jobs.',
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListPatchJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaParentPatchJobsExecute = os
  .route({
    method: 'POST',
    path: '/v1beta/{parent}/patchJobs:execute',
    tags: ['projects'],
    description: 'Patch VM instances by creating and running a patch job.',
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
      'description?': type('string').describe(
        'Description of the patch job. Length of the description is limited to 1024 characters.',
      ),
      'displayName?': type('string').describe(
        'Display name for this patch job. This does not have to be unique.',
      ),
      'dryRun?': type('boolean').describe(
        'If this patch is a dry-run only, instances are contacted but will do nothing.',
      ),
      'duration?': type('string').describe(
        'Duration of the patch job. After the duration ends, the patch job times out.',
      ),
      'instanceFilter?': PatchInstanceFilterSchema,
      'patchConfig?': PatchConfigSchema,
      'rollout?': PatchRolloutSchema,
    }),
  )
  .output(PatchJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
