import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  SasPortalChannelWithScoreSchema,
  SasPortalDeploymentSchema,
  SasPortalDeviceConfigSchema,
  SasPortalDeviceGrantSchema,
  SasPortalDeviceMetadataSchema,
  SasPortalDeviceSchema,
  SasPortalEmptySchema,
  SasPortalFrequencyRangeSchema,
  SasPortalGenerateSecretResponseSchema,
  SasPortalListCustomersResponseSchema,
  SasPortalListDeploymentsResponseSchema,
  SasPortalListDevicesResponseSchema,
  SasPortalListNodesResponseSchema,
  SasPortalNodeSchema,
  SasPortalOperationSchema,
  SasPortalPolicySchema,
  SasPortalProvisionDeploymentResponseSchema,
  SasPortalTestPermissionsResponseSchema,
  SasPortalValidateInstallerResponseSchema,
} from './components'

export const contract = {
  getV1alpha1Customers: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/customers',
      tags: ['customers'],
      description: 'Returns a list of requested customers.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
    .output(SasPortalListCustomersResponseSchema),
  postV1alpha1CustomersProvisionDeployment: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/customers:provisionDeployment',
      tags: ['customers'],
      description:
        'Creates a new SAS deployment through the GCP workflow. Creates a SAS organization if an organization match is not found.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        newDeploymentDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. If this field is set, and a new SAS Portal Deployment needs to be created, its display name will be set to the value of this field.',
            ),
          ),
        ),
        newOrganizationDisplayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. If this field is set, and a new SAS Portal Organization needs to be created, its display name will be set to the value of this field.',
            ),
          ),
        ),
      }),
    )
    .output(SasPortalProvisionDeploymentResponseSchema),
  postV1alpha1InstallerGenerateSecret: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/installer:generateSecret',
      tags: ['installer'],
      description: 'Generates a secret to be used with the ValidateInstaller.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
    .output(SasPortalGenerateSecretResponseSchema),
  postV1alpha1InstallerValidate: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/installer:validate',
      tags: ['installer'],
      description: 'Validates the identity of a Certified Professional Installer (CPI).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        encodedSecret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. JSON Web Token signed using a CPI private key. Payload must include a "secret" claim whose value is the secret.',
            ),
          ),
        ),
        installerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
            ),
          ),
        ),
        secret: v.optional(
          v.pipe(v.string(), v.description('Required. Secret returned by the GenerateSecret.')),
        ),
      }),
    )
    .output(SasPortalValidateInstallerResponseSchema),
  postV1alpha1PoliciesGet: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/policies:get',
      tags: ['policies'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The resource for which the policy is being requested.'),
          ),
        ),
      }),
    )
    .output(SasPortalPolicySchema),
  postV1alpha1PoliciesSet: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/policies:set',
      tags: ['policies'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        disableNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Set the field as `true` to disable the onboarding notification.',
            ),
          ),
        ),
        policy: v.optional(SasPortalPolicySchema),
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The resource for which the policy is being specified. This policy replaces any existing policy.',
            ),
          ),
        ),
      }),
    )
    .output(SasPortalPolicySchema),
  postV1alpha1PoliciesTest: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/policies:test',
      tags: ['policies'],
      description: 'Returns permissions that a caller has on the specified resource.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The set of permissions to check for the `resource`.'),
          ),
        ),
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The resource for which the permissions are being requested.'),
          ),
        ),
      }),
    )
    .output(SasPortalTestPermissionsResponseSchema),
  getV1alpha1Name: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}',
      tags: ['nodes'],
      description: 'Returns a requested node.',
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
    .output(SasPortalNodeSchema),
  deleteV1alpha1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1alpha1/{name}',
      tags: ['nodes'],
      description: 'Deletes a node.',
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
    .output(SasPortalEmptySchema),
  patchV1alpha1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1alpha1/{name}',
      tags: ['nodes'],
      description: 'Updates an existing node.',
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
        displayName: v.optional(v.pipe(v.string(), v.description("The node's display name."))),
        sasUserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('User ids used by the devices belonging to this node.'),
          ),
        ),
      }),
    )
    .output(SasPortalNodeSchema),
  postV1alpha1NameMove: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:move',
      tags: ['nodes'],
      description: 'Moves a node under another node or customer.',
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
        destination: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The name of the new parent resource node or customer to reparent the node under.',
            ),
          ),
        ),
      }),
    )
    .output(SasPortalOperationSchema),
  postV1alpha1NameSignDevice: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:signDevice',
      tags: ['nodes'],
      description: 'Signs a device.',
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
        device: v.optional(SasPortalDeviceSchema),
      }),
    )
    .output(SasPortalEmptySchema),
  patchV1alpha1NameUpdateSigned: oc
    .route({
      method: 'PATCH',
      path: '/v1alpha1/{name}:updateSigned',
      tags: ['nodes'],
      description: 'Updates a signed device.',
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
        encodedDevice: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
            ),
          ),
        ),
        installerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Unique installer ID (CPI ID) from the Certified Professional Installers database.',
            ),
          ),
        ),
      }),
    )
    .output(SasPortalDeviceSchema),
  getV1alpha1ParentDeployments: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/deployments',
      tags: ['nodes'],
      description: 'Lists deployments.',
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
    .output(SasPortalListDeploymentsResponseSchema),
  postV1alpha1ParentDeployments: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/deployments',
      tags: ['nodes'],
      description: 'Creates a new deployment.',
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
        displayName: v.optional(
          v.pipe(v.string(), v.description("The deployment's display name.")),
        ),
        frns: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Resource name.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        sasUserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.',
            ),
          ),
        ),
      }),
    )
    .output(SasPortalDeploymentSchema),
  getV1alpha1ParentDevices: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/devices',
      tags: ['nodes'],
      description: 'Lists devices under a node or customer.',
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
    .output(SasPortalListDevicesResponseSchema),
  postV1alpha1ParentDevices: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/devices',
      tags: ['nodes'],
      description: 'Creates a device under a node or customer.',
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
        activeConfig: v.optional(SasPortalDeviceConfigSchema),
        currentChannels: v.optional(
          v.pipe(
            v.array(SasPortalChannelWithScoreSchema),
            v.description('Output only. Current channels with scores.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deviceMetadata: v.optional(SasPortalDeviceMetadataSchema),
        displayName: v.optional(v.pipe(v.string(), v.description('Device display name.'))),
        fccId: v.optional(v.pipe(v.string(), v.description('The FCC identifier of the device.'))),
        grantRangeAllowlists: v.optional(
          v.pipe(
            v.array(SasPortalFrequencyRangeSchema),
            v.description(
              'Only ranges that are within the allowlists are available for new grants.',
            ),
          ),
        ),
        grants: v.optional(
          v.pipe(
            v.array(SasPortalDeviceGrantSchema),
            v.description('Output only. Grants held by the device.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Output only. The resource path name.'))),
        preloadedConfig: v.optional(SasPortalDeviceConfigSchema),
        serialNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('A serial number assigned to the device by the device manufacturer.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['DEVICE_STATE_UNSPECIFIED', 'RESERVED', 'REGISTERED', 'DEREGISTERED']),
            v.description('Output only. Device state.'),
          ),
        ),
      }),
    )
    .output(SasPortalDeviceSchema),
  postV1alpha1ParentDevicesCreateSigned: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/devices:createSigned',
      tags: ['nodes'],
      description: 'Creates a signed device under a node or customer.',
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
        encodedDevice: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
            ),
          ),
        ),
        installerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
            ),
          ),
        ),
      }),
    )
    .output(SasPortalDeviceSchema),
  getV1alpha1ParentNodes: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/nodes',
      tags: ['nodes'],
      description: 'Lists nodes.',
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
    .output(SasPortalListNodesResponseSchema),
  postV1alpha1ParentNodes: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/nodes',
      tags: ['nodes'],
      description: 'Creates a new node.',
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
        displayName: v.optional(v.pipe(v.string(), v.description("The node's display name."))),
        name: v.optional(v.pipe(v.string(), v.description('Output only. Resource name.'))),
        sasUserIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('User ids used by the devices belonging to this node.'),
          ),
        ),
      }),
    )
    .output(SasPortalNodeSchema),
}
