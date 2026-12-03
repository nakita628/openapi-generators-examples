import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  postV1betaInstanceLookupEffectiveGuestPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta/{instance}:lookupEffectiveGuestPolicy',
      tags: ['projects'],
      description:
        'Lookup the effective guest policy that applies to a VM instance. This lookup merges all policies that are assigned to the instance ancestry.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        instance: v.string(),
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
        osArchitecture: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
            ),
          ),
        ),
        osShortName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
            ),
          ),
        ),
        osVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
            ),
          ),
        ),
      }),
    )
    .output(EffectiveGuestPolicySchema),
  getV1betaName: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description:
        'Get the patch job. This can be used to track the progress of an ongoing patch job or review the details of completed jobs.',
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
    .output(PatchJobSchema),
  deleteV1betaName: oc
    .route({
      method: 'DELETE',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Delete an OS Config patch deployment.',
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
    .output(EmptySchema),
  patchV1betaName: oc
    .route({
      method: 'PATCH',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Update an OS Config patch deployment.',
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
        updateMask: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
            ),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Duration of the patch. After the duration ends, the patch times out.',
            ),
          ),
        ),
        instanceFilter: v.optional(PatchInstanceFilterSchema),
        lastExecuteTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        oneTimeSchedule: v.optional(OneTimeScheduleSchema),
        patchConfig: v.optional(PatchConfigSchema),
        recurringSchedule: v.optional(RecurringScheduleSchema),
        rollout: v.optional(PatchRolloutSchema),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED']),
            v.description('Output only. Current state of the patch deployment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PatchDeploymentSchema),
  postV1betaNameCancel: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:cancel',
      tags: ['projects'],
      description:
        'Cancel a patch job. The patch job must be active. Canceled patch jobs cannot be restarted.',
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
    .output(PatchJobSchema),
  postV1betaNamePause: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:pause',
      tags: ['projects'],
      description:
        'Change state of patch deployment to "PAUSED". Patch deployment in paused state doesn\'t generate patch jobs.',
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
    .output(PatchDeploymentSchema),
  postV1betaNameResume: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:resume',
      tags: ['projects'],
      description:
        'Change state of patch deployment back to "ACTIVE". Patch deployment in active state continues to generate patch jobs.',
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
    .output(PatchDeploymentSchema),
  getV1betaParentGuestPolicies: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/guestPolicies',
      tags: ['projects'],
      description: 'Get a page of OS Config guest policies.',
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
    .output(ListGuestPoliciesResponseSchema),
  postV1betaParentGuestPolicies: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/guestPolicies',
      tags: ['projects'],
      description: 'Create an OS Config guest policy.',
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
        guestPolicyId: v.optional(v.string()),
        assignment: v.optional(AssignmentSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time this guest policy was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the guest policy. Length of the description is limited to 1024 characters.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
            ),
          ),
        ),
        packageRepositories: v.optional(
          v.pipe(
            v.array(PackageRepositorySchema),
            v.description(
              'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
            ),
          ),
        ),
        packages: v.optional(
          v.pipe(
            v.array(PackageSchema),
            v.description('The software packages to be managed by this policy.'),
          ),
        ),
        recipes: v.optional(
          v.pipe(
            v.array(SoftwareRecipeSchema),
            v.description('A list of Recipes to install on the VM instance.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Last time this guest policy was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GuestPolicySchema),
  getV1betaParentInstanceDetails: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/instanceDetails',
      tags: ['projects'],
      description: 'Get a list of instance details for a given patch job.',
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
    .output(ListPatchJobInstanceDetailsResponseSchema),
  getV1betaParentPatchDeployments: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/patchDeployments',
      tags: ['projects'],
      description: 'Get a page of OS Config patch deployments.',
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
    .output(ListPatchDeploymentsResponseSchema),
  postV1betaParentPatchDeployments: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/patchDeployments',
      tags: ['projects'],
      description: 'Create an OS Config patch deployment.',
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
        patchDeploymentId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
            ),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Duration of the patch. After the duration ends, the patch times out.',
            ),
          ),
        ),
        instanceFilter: v.optional(PatchInstanceFilterSchema),
        lastExecuteTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
            ),
          ),
        ),
        oneTimeSchedule: v.optional(OneTimeScheduleSchema),
        patchConfig: v.optional(PatchConfigSchema),
        recurringSchedule: v.optional(RecurringScheduleSchema),
        rollout: v.optional(PatchRolloutSchema),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED']),
            v.description('Output only. Current state of the patch deployment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PatchDeploymentSchema),
  getV1betaParentPatchJobs: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/patchJobs',
      tags: ['projects'],
      description: 'Get a list of patch jobs.',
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
    .output(ListPatchJobsResponseSchema),
  postV1betaParentPatchJobsExecute: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/patchJobs:execute',
      tags: ['projects'],
      description: 'Patch VM instances by creating and running a patch job.',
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the patch job. Length of the description is limited to 1024 characters.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Display name for this patch job. This does not have to be unique.'),
          ),
        ),
        dryRun: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If this patch is a dry-run only, instances are contacted but will do nothing.',
            ),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Duration of the patch job. After the duration ends, the patch job times out.',
            ),
          ),
        ),
        instanceFilter: v.optional(PatchInstanceFilterSchema),
        patchConfig: v.optional(PatchConfigSchema),
        rollout: v.optional(PatchRolloutSchema),
      }),
    )
    .output(PatchJobSchema),
}
