import { os } from '@orpc/server'
import * as z from 'zod'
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
} from '../components'

export const getV1alpha1Customers = os
  .route({
    method: 'GET',
    path: '/v1alpha1/customers',
    tags: ['customers'],
    description: 'Returns a list of requested customers.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(SasPortalListCustomersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1CustomersProvisionDeployment = os
  .route({
    method: 'POST',
    path: '/v1alpha1/customers:provisionDeployment',
    tags: ['customers'],
    description:
      'Creates a new SAS deployment through the GCP workflow. Creates a SAS organization if an organization match is not found.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      newDeploymentDisplayName: z
        .string()
        .meta({
          description:
            'Optional. If this field is set, and a new SAS Portal Deployment needs to be created, its display name will be set to the value of this field.',
        })
        .exactOptional(),
      newOrganizationDisplayName: z
        .string()
        .meta({
          description:
            'Optional. If this field is set, and a new SAS Portal Organization needs to be created, its display name will be set to the value of this field.',
        })
        .exactOptional(),
    }),
  )
  .output(SasPortalProvisionDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1InstallerGenerateSecret = os
  .route({
    method: 'POST',
    path: '/v1alpha1/installer:generateSecret',
    tags: ['installer'],
    description: 'Generates a secret to be used with the ValidateInstaller.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
  .output(SasPortalGenerateSecretResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1InstallerValidate = os
  .route({
    method: 'POST',
    path: '/v1alpha1/installer:validate',
    tags: ['installer'],
    description: 'Validates the identity of a Certified Professional Installer (CPI).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      encodedSecret: z
        .string()
        .meta({
          description:
            'Required. JSON Web Token signed using a CPI private key. Payload must include a "secret" claim whose value is the secret.',
        })
        .exactOptional(),
      installerId: z
        .string()
        .meta({
          description:
            'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
        })
        .exactOptional(),
      secret: z
        .string()
        .meta({ description: 'Required. Secret returned by the GenerateSecret.' })
        .exactOptional(),
    }),
  )
  .output(SasPortalValidateInstallerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1PoliciesGet = os
  .route({
    method: 'POST',
    path: '/v1alpha1/policies:get',
    tags: ['policies'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      resource: z
        .string()
        .meta({ description: 'Required. The resource for which the policy is being requested.' })
        .exactOptional(),
    }),
  )
  .output(SasPortalPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1PoliciesSet = os
  .route({
    method: 'POST',
    path: '/v1alpha1/policies:set',
    tags: ['policies'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      disableNotification: z
        .boolean()
        .meta({
          description: 'Optional. Set the field as `true` to disable the onboarding notification.',
        })
        .exactOptional(),
      policy: SasPortalPolicySchema.exactOptional(),
      resource: z
        .string()
        .meta({
          description:
            'Required. The resource for which the policy is being specified. This policy replaces any existing policy.',
        })
        .exactOptional(),
    }),
  )
  .output(SasPortalPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1PoliciesTest = os
  .route({
    method: 'POST',
    path: '/v1alpha1/policies:test',
    tags: ['policies'],
    description: 'Returns permissions that a caller has on the specified resource.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      permissions: z
        .array(z.string())
        .meta({ description: 'The set of permissions to check for the `resource`.' })
        .exactOptional(),
      resource: z
        .string()
        .meta({
          description: 'Required. The resource for which the permissions are being requested.',
        })
        .exactOptional(),
    }),
  )
  .output(SasPortalTestPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1Name = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{name}',
    tags: ['nodes'],
    description: 'Returns a requested node.',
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
  .output(SasPortalNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1alpha1Name = os
  .route({
    method: 'DELETE',
    path: '/v1alpha1/{name}',
    tags: ['nodes'],
    description: 'Deletes a node.',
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
  .output(SasPortalEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1alpha1Name = os
  .route({
    method: 'PATCH',
    path: '/v1alpha1/{name}',
    tags: ['nodes'],
    description: 'Updates an existing node.',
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
      displayName: z.string().meta({ description: "The node's display name." }).exactOptional(),
      sasUserIds: z
        .array(z.string())
        .meta({ description: 'User ids used by the devices belonging to this node.' })
        .exactOptional(),
    }),
  )
  .output(SasPortalNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameMove = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:move',
    tags: ['nodes'],
    description: 'Moves a node under another node or customer.',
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
      destination: z
        .string()
        .meta({
          description:
            'Required. The name of the new parent resource node or customer to reparent the node under.',
        })
        .exactOptional(),
    }),
  )
  .output(SasPortalOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1NameSignDevice = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{name}:signDevice',
    tags: ['nodes'],
    description: 'Signs a device.',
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
      device: SasPortalDeviceSchema.exactOptional(),
    }),
  )
  .output(SasPortalEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1alpha1NameUpdateSigned = os
  .route({
    method: 'PATCH',
    path: '/v1alpha1/{name}:updateSigned',
    tags: ['nodes'],
    description: 'Updates a signed device.',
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
      encodedDevice: z
        .string()
        .meta({
          description:
            'Required. The JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
        })
        .exactOptional(),
      installerId: z
        .string()
        .meta({
          description:
            'Required. Unique installer ID (CPI ID) from the Certified Professional Installers database.',
        })
        .exactOptional(),
    }),
  )
  .output(SasPortalDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentDeployments = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/deployments',
    tags: ['nodes'],
    description: 'Lists deployments.',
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(SasPortalListDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentDeployments = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/deployments',
    tags: ['nodes'],
    description: 'Creates a new deployment.',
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
      displayName: z
        .string()
        .meta({ description: "The deployment's display name." })
        .exactOptional(),
      frns: z
        .array(z.string())
        .meta({
          description:
            'Output only. The FCC Registration Numbers (FRNs) copied from its direct parent.',
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Output only. Resource name.', readOnly: true })
        .exactOptional(),
      sasUserIds: z
        .array(z.string())
        .meta({
          description:
            'User ID used by the devices belonging to this deployment. Each deployment should be associated with one unique user ID.',
        })
        .exactOptional(),
    }),
  )
  .output(SasPortalDeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentDevices = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/devices',
    tags: ['nodes'],
    description: 'Lists devices under a node or customer.',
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(SasPortalListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentDevices = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/devices',
    tags: ['nodes'],
    description: 'Creates a device under a node or customer.',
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
      activeConfig: SasPortalDeviceConfigSchema.exactOptional(),
      currentChannels: z
        .array(SasPortalChannelWithScoreSchema)
        .meta({ description: 'Output only. Current channels with scores.', readOnly: true })
        .exactOptional(),
      deviceMetadata: SasPortalDeviceMetadataSchema.exactOptional(),
      displayName: z.string().meta({ description: 'Device display name.' }).exactOptional(),
      fccId: z.string().meta({ description: 'The FCC identifier of the device.' }).exactOptional(),
      grantRangeAllowlists: z
        .array(SasPortalFrequencyRangeSchema)
        .meta({
          description: 'Only ranges that are within the allowlists are available for new grants.',
        })
        .exactOptional(),
      grants: z
        .array(SasPortalDeviceGrantSchema)
        .meta({ description: 'Output only. Grants held by the device.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Output only. The resource path name.' })
        .exactOptional(),
      preloadedConfig: SasPortalDeviceConfigSchema.exactOptional(),
      serialNumber: z
        .string()
        .meta({ description: 'A serial number assigned to the device by the device manufacturer.' })
        .exactOptional(),
      state: z
        .enum(['DEVICE_STATE_UNSPECIFIED', 'RESERVED', 'REGISTERED', 'DEREGISTERED'])
        .meta({ description: 'Output only. Device state.' })
        .exactOptional(),
    }),
  )
  .output(SasPortalDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentDevicesCreateSigned = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/devices:createSigned',
    tags: ['nodes'],
    description: 'Creates a signed device under a node or customer.',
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
      encodedDevice: z
        .string()
        .meta({
          description:
            'Required. JSON Web Token signed using a CPI private key. Payload must be the JSON encoding of the device. The user_id field must be set.',
        })
        .exactOptional(),
      installerId: z
        .string()
        .meta({
          description:
            'Required. Unique installer id (CPI ID) from the Certified Professional Installers database.',
        })
        .exactOptional(),
    }),
  )
  .output(SasPortalDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alpha1ParentNodes = os
  .route({
    method: 'GET',
    path: '/v1alpha1/{parent}/nodes',
    tags: ['nodes'],
    description: 'Lists nodes.',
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(SasPortalListNodesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alpha1ParentNodes = os
  .route({
    method: 'POST',
    path: '/v1alpha1/{parent}/nodes',
    tags: ['nodes'],
    description: 'Creates a new node.',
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
      displayName: z.string().meta({ description: "The node's display name." }).exactOptional(),
      name: z.string().meta({ description: 'Output only. Resource name.' }).exactOptional(),
      sasUserIds: z
        .array(z.string())
        .meta({ description: 'User ids used by the devices belonging to this node.' })
        .exactOptional(),
    }),
  )
  .output(SasPortalNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
