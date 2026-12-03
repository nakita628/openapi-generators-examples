import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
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
      type({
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
        'newDeploymentDisplayName?': type('string').describe(
          'Optional. If this field is set, and a new SAS Portal Deployment needs to be created, its display name will be set to the value of this field.',
        ),
        'newOrganizationDisplayName?': type('string').describe(
          'Optional. If this field is set, and a new SAS Portal Organization needs to be created, its display name will be set to the value of this field.',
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
      type({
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
      type({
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
        'encodedSecret?': type('string').describe(
          'Required. JSON Web Token signed using a CPI private key. Payload must include a "secret" claim whose value is the secret.',
        ),
        'installerId?': type('string').describe(
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
        ),
        'secret?': type('string').describe('Required. Secret returned by the GenerateSecret.'),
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
      type({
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
        'resource?': type('string').describe(
          'Required. The resource for which the policy is being requested.',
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
      type({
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
        'disableNotification?': type('boolean').describe(
          'Optional. Set the field as `true` to disable the onboarding notification.',
        ),
        'policy?': SasPortalPolicySchema,
        'resource?': type('string').describe(
          'Required. The resource for which the policy is being specified. This policy replaces any existing policy.',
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
      type({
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
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the `resource`.',
        ),
        'resource?': type('string').describe(
          'Required. The resource for which the permissions are being requested.',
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
        'displayName?': type('string').describe("The node's display name."),
        'sasUserIds?': type('string[]').describe(
          'User ids used by the devices belonging to this node.',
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
        'destination?': type('string').describe(
          'Required. The name of the new parent resource node or customer to reparent the node under.',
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
        'device?': SasPortalDeviceSchema,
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
        'encodedDevice?': type('string').describe(
          'Required. The JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
        ),
        'installerId?': type('string').describe(
          'Required. Unique installer ID (CPI ID) from the Certified Professional Installers database.',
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
        'displayName?': type('string').describe("The deployment's display name."),
        'frns?': type('string[]').describe(
          'Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.',
        ),
        'name?': type('string').describe('Output only. Resource name.'),
        'sasUserIds?': type('string[]').describe(
          'User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.',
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
        'activeConfig?': SasPortalDeviceConfigSchema,
        'currentChannels?': type(SasPortalChannelWithScoreSchema)
          .array()
          .describe('Output only. Current channels with scores.'),
        'deviceMetadata?': SasPortalDeviceMetadataSchema,
        'displayName?': type('string').describe('Device display name.'),
        'fccId?': type('string').describe('The FCC identifier of the device.'),
        'grantRangeAllowlists?': type(SasPortalFrequencyRangeSchema)
          .array()
          .describe('Only ranges that are within the allowlists are available for new grants.'),
        'grants?': type(SasPortalDeviceGrantSchema)
          .array()
          .describe('Output only. Grants held by the device.'),
        'name?': type('string').describe('Output only. The resource path name.'),
        'preloadedConfig?': SasPortalDeviceConfigSchema,
        'serialNumber?': type('string').describe(
          'A serial number assigned to the device by the device manufacturer.',
        ),
        'state?': type(
          "'DEVICE_STATE_UNSPECIFIED' | 'RESERVED' | 'REGISTERED' | 'DEREGISTERED'",
        ).describe('Output only. Device state.'),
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
        'encodedDevice?': type('string').describe(
          'Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
        ),
        'installerId?': type('string').describe(
          'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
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
        'displayName?': type('string').describe("The node's display name."),
        'name?': type('string').describe('Output only. Resource name.'),
        'sasUserIds?': type('string[]').describe(
          'User ids used by the devices belonging to this node.',
        ),
      }),
    )
    .output(SasPortalNodeSchema),
}
