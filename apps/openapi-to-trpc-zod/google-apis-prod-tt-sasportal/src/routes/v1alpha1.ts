import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1alpha1Router = t.router({
  getV1alpha1Customers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SasPortalListCustomersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1CustomersProvisionDeployment: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1InstallerGenerateSecret: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SasPortalGenerateSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1InstallerValidate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1PoliciesGet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1PoliciesSet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        disableNotification: z
          .boolean()
          .meta({
            description:
              'Optional. Set the field as `true` to disable the onboarding notification.',
          })
          .exactOptional(),
        policy: SasPortalPolicySchema.meta({
          description: 'Required. The policy to be applied to the `resource`.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1PoliciesTest: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(SasPortalNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(SasPortalEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        displayName: z.string().meta({ description: "The node's display name." }).exactOptional(),
        sasUserIds: z
          .array(z.string())
          .meta({ description: 'User ids used by the devices belonging to this node.' })
          .exactOptional(),
      }),
    )
    .output(SasPortalNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameMove: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameSignDevice: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        device: SasPortalDeviceSchema.meta({
          description:
            'Required. The device to sign. The device fields name, fcc_id and serial_number must be set. The user_id field must be set.',
        }).exactOptional(),
      }),
    )
    .output(SasPortalEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1NameUpdateSigned: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentDeployments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SasPortalListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentDeployments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentDevices: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SasPortalListDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentDevices: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        activeConfig: SasPortalDeviceConfigSchema.meta({
          description: 'Output only. Current configuration of the device as registered to the SAS.',
        }).exactOptional(),
        currentChannels: z
          .array(SasPortalChannelWithScoreSchema)
          .meta({ description: 'Output only. Current channels with scores.', readOnly: true })
          .exactOptional(),
        deviceMetadata: SasPortalDeviceMetadataSchema.meta({
          description:
            'Device parameters that can be overridden by both SAS Portal and SAS registration requests.',
        }).exactOptional(),
        displayName: z.string().meta({ description: 'Device display name.' }).exactOptional(),
        fccId: z
          .string()
          .meta({ description: 'The FCC identifier of the device.' })
          .exactOptional(),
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
        preloadedConfig: SasPortalDeviceConfigSchema.meta({
          description: 'Configuration of the device, as specified via SAS Portal API.',
        }).exactOptional(),
        serialNumber: z
          .string()
          .meta({
            description: 'A serial number assigned to the device by the device manufacturer.',
          })
          .exactOptional(),
        state: z
          .enum(['DEVICE_STATE_UNSPECIFIED', 'RESERVED', 'REGISTERED', 'DEREGISTERED'])
          .meta({ description: 'Output only. Device state.' })
          .exactOptional(),
      }),
    )
    .output(SasPortalDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentDevicesCreateSigned: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentNodes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(SasPortalListNodesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentNodes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        displayName: z.string().meta({ description: "The node's display name." }).exactOptional(),
        name: z.string().meta({ description: 'Output only. Resource name.' }).exactOptional(),
        sasUserIds: z
          .array(z.string())
          .meta({ description: 'User ids used by the devices belonging to this node.' })
          .exactOptional(),
      }),
    )
    .output(SasPortalNodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
