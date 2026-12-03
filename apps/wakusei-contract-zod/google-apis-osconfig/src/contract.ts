import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        instance: z.string(),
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
        osArchitecture: z
          .string()
          .meta({
            description:
              'Architecture of OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
          })
          .exactOptional(),
        osShortName: z
          .string()
          .meta({
            description:
              'Short name of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that instance.',
          })
          .exactOptional(),
        osVersion: z
          .string()
          .meta({
            description:
              'Version of the OS running on the instance. The OS Config agent only provides this field for targeting if OS Inventory is enabled for that VM instance.',
          })
          .exactOptional(),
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
  patchV1betaName: oc
    .route({
      method: 'PATCH',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Update an OS Config patch deployment.',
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
        updateMask: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
          })
          .exactOptional(),
        duration: z
          .string()
          .meta({
            description:
              'Optional. Duration of the patch. After the duration ends, the patch times out.',
          })
          .exactOptional(),
        instanceFilter: PatchInstanceFilterSchema.exactOptional(),
        lastExecuteTime: z
          .string()
          .meta({
            description:
              'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            readOnly: true,
          })
          .exactOptional(),
        oneTimeSchedule: OneTimeScheduleSchema.exactOptional(),
        patchConfig: PatchConfigSchema.exactOptional(),
        recurringSchedule: RecurringScheduleSchema.exactOptional(),
        rollout: PatchRolloutSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED'])
          .meta({
            description: 'Output only. Current state of the patch deployment.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            readOnly: true,
          })
          .exactOptional(),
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
        guestPolicyId: z.string().exactOptional(),
        assignment: AssignmentSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Time this guest policy was created.', readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Description of the guest policy. Length of the description is limited to 1024 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              "The etag for this guest policy. If this is provided on update, it must match the server's etag.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. Unique name of the resource in this project using one of the following forms: `projects/{project_number}/guestPolicies/{guest_policy_id}`.',
          })
          .exactOptional(),
        packageRepositories: z
          .array(PackageRepositorySchema)
          .meta({
            description:
              'A list of package repositories to configure on the VM instance. This is done before any other configs are applied so they can use these repos. Package repositories are only configured if the corresponding package manager(s) are available.',
          })
          .exactOptional(),
        packages: z
          .array(PackageSchema)
          .meta({ description: 'The software packages to be managed by this policy.' })
          .exactOptional(),
        recipes: z
          .array(SoftwareRecipeSchema)
          .meta({ description: 'A list of Recipes to install on the VM instance.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Last time this guest policy was updated.',
            readOnly: true,
          })
          .exactOptional(),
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
        patchDeploymentId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. Time the patch deployment was created. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional. Description of the patch deployment. Length of the description is limited to 1024 characters.',
          })
          .exactOptional(),
        duration: z
          .string()
          .meta({
            description:
              'Optional. Duration of the patch. After the duration ends, the patch times out.',
          })
          .exactOptional(),
        instanceFilter: PatchInstanceFilterSchema.exactOptional(),
        lastExecuteTime: z
          .string()
          .meta({
            description:
              'Output only. The last time a patch job was started by this deployment. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Unique name for the patch deployment resource in a project. The patch deployment name is in the form: `projects/{project_id}/patchDeployments/{patch_deployment_id}`. This field is ignored when you create a new patch deployment.',
          })
          .exactOptional(),
        oneTimeSchedule: OneTimeScheduleSchema.exactOptional(),
        patchConfig: PatchConfigSchema.exactOptional(),
        recurringSchedule: RecurringScheduleSchema.exactOptional(),
        rollout: PatchRolloutSchema.exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'PAUSED'])
          .meta({
            description: 'Output only. Current state of the patch deployment.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. Time the patch deployment was last updated. Timestamp is in [RFC3339](https://www.ietf.org/rfc/rfc3339.txt) text format.',
            readOnly: true,
          })
          .exactOptional(),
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
        description: z
          .string()
          .meta({
            description:
              'Description of the patch job. Length of the description is limited to 1024 characters.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description: 'Display name for this patch job. This does not have to be unique.',
          })
          .exactOptional(),
        dryRun: z
          .boolean()
          .meta({
            description:
              'If this patch is a dry-run only, instances are contacted but will do nothing.',
          })
          .exactOptional(),
        duration: z
          .string()
          .meta({
            description:
              'Duration of the patch job. After the duration ends, the patch job times out.',
          })
          .exactOptional(),
        instanceFilter: PatchInstanceFilterSchema.exactOptional(),
        patchConfig: PatchConfigSchema.exactOptional(),
        rollout: PatchRolloutSchema.exactOptional(),
      }),
    )
    .output(PatchJobSchema),
}
