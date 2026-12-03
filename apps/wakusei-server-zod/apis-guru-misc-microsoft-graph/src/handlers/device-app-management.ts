import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphAndroidManagedAppProtectionSchema,
  MicrosoftGraphDefaultManagedAppProtectionSchema,
  MicrosoftGraphDeviceAppManagementSchema,
  MicrosoftGraphIosManagedAppProtectionSchema,
  MicrosoftGraphManagedAppPolicySchema,
  MicrosoftGraphManagedAppRegistrationSchema,
  MicrosoftGraphManagedAppStatusSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationSchema,
  MicrosoftGraphManagedEBookAssignmentSchema,
  MicrosoftGraphManagedEBookSchema,
  MicrosoftGraphManagedMobileAppSchema,
  MicrosoftGraphMdmWindowsInformationProtectionPolicySchema,
  MicrosoftGraphMobileAppAssignmentSchema,
  MicrosoftGraphMobileAppCategorySchema,
  MicrosoftGraphMobileAppSchema,
  MicrosoftGraphTargetedManagedAppConfigurationSchema,
  MicrosoftGraphTargetedManagedAppGroupTypeSchema,
  MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
  MicrosoftGraphVppTokenSchema,
  MicrosoftGraphWindowsInformationProtectionPolicySchema,
} from '../components'

export const getDeviceAppManagement = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement',
    tags: ['deviceAppManagement.deviceAppManagement'],
    summary: 'Get deviceAppManagement',
  })
  .input(
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'isEnabledForMicrosoftStoreForBusiness',
                  'microsoftStoreForBusinessLanguage',
                  'microsoftStoreForBusinessLastCompletedApplicationSyncTime',
                  'microsoftStoreForBusinessLastSuccessfulSyncDateTime',
                  'managedEBooks',
                  'mobileAppCategories',
                  'mobileAppConfigurations',
                  'mobileApps',
                  'vppTokens',
                  'androidManagedAppProtections',
                  'defaultManagedAppProtections',
                  'iosManagedAppProtections',
                  'managedAppPolicies',
                  'managedAppRegistrations',
                  'managedAppStatuses',
                  'mdmWindowsInformationProtectionPolicies',
                  'targetedManagedAppConfigurations',
                  'windowsInformationProtectionPolicies',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  '*',
                  'managedEBooks',
                  'mobileAppCategories',
                  'mobileAppConfigurations',
                  'mobileApps',
                  'vppTokens',
                  'androidManagedAppProtections',
                  'defaultManagedAppProtections',
                  'iosManagedAppProtections',
                  'managedAppPolicies',
                  'managedAppRegistrations',
                  'managedAppStatuses',
                  'mdmWindowsInformationProtectionPolicies',
                  'targetedManagedAppConfigurations',
                  'windowsInformationProtectionPolicies',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagement = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement',
    tags: ['deviceAppManagement.deviceAppManagement'],
    summary: 'Update deviceAppManagement',
  })
  .input(MicrosoftGraphDeviceAppManagementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementAndroidManagedAppProtections = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/androidManagedAppProtections',
    tags: ['deviceAppManagement.androidManagedAppProtection'],
    summary: 'Get androidManagedAppProtections from deviceAppManagement',
    description: 'Android managed app policies.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'version',
                  'version desc',
                  'allowedDataStorageLocations',
                  'allowedDataStorageLocations desc',
                  'allowedInboundDataTransferSources',
                  'allowedInboundDataTransferSources desc',
                  'allowedOutboundClipboardSharingLevel',
                  'allowedOutboundClipboardSharingLevel desc',
                  'allowedOutboundDataTransferDestinations',
                  'allowedOutboundDataTransferDestinations desc',
                  'contactSyncBlocked',
                  'contactSyncBlocked desc',
                  'dataBackupBlocked',
                  'dataBackupBlocked desc',
                  'deviceComplianceRequired',
                  'deviceComplianceRequired desc',
                  'disableAppPinIfDevicePinIsSet',
                  'disableAppPinIfDevicePinIsSet desc',
                  'fingerprintBlocked',
                  'fingerprintBlocked desc',
                  'managedBrowser',
                  'managedBrowser desc',
                  'managedBrowserToOpenLinksRequired',
                  'managedBrowserToOpenLinksRequired desc',
                  'maximumPinRetries',
                  'maximumPinRetries desc',
                  'minimumPinLength',
                  'minimumPinLength desc',
                  'minimumRequiredAppVersion',
                  'minimumRequiredAppVersion desc',
                  'minimumRequiredOsVersion',
                  'minimumRequiredOsVersion desc',
                  'minimumWarningAppVersion',
                  'minimumWarningAppVersion desc',
                  'minimumWarningOsVersion',
                  'minimumWarningOsVersion desc',
                  'organizationalCredentialsRequired',
                  'organizationalCredentialsRequired desc',
                  'periodBeforePinReset',
                  'periodBeforePinReset desc',
                  'periodOfflineBeforeAccessCheck',
                  'periodOfflineBeforeAccessCheck desc',
                  'periodOfflineBeforeWipeIsEnforced',
                  'periodOfflineBeforeWipeIsEnforced desc',
                  'periodOnlineBeforeAccessCheck',
                  'periodOnlineBeforeAccessCheck desc',
                  'pinCharacterSet',
                  'pinCharacterSet desc',
                  'pinRequired',
                  'pinRequired desc',
                  'printBlocked',
                  'printBlocked desc',
                  'saveAsBlocked',
                  'saveAsBlocked desc',
                  'simplePinBlocked',
                  'simplePinBlocked desc',
                  'isAssigned',
                  'isAssigned desc',
                  'customBrowserDisplayName',
                  'customBrowserDisplayName desc',
                  'customBrowserPackageId',
                  'customBrowserPackageId desc',
                  'deployedAppCount',
                  'deployedAppCount desc',
                  'disableAppEncryptionIfDeviceEncryptionIsEnabled',
                  'disableAppEncryptionIfDeviceEncryptionIsEnabled desc',
                  'encryptAppData',
                  'encryptAppData desc',
                  'minimumRequiredPatchVersion',
                  'minimumRequiredPatchVersion desc',
                  'minimumWarningPatchVersion',
                  'minimumWarningPatchVersion desc',
                  'screenCaptureBlocked',
                  'screenCaptureBlocked desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                  'allowedDataStorageLocations',
                  'allowedInboundDataTransferSources',
                  'allowedOutboundClipboardSharingLevel',
                  'allowedOutboundDataTransferDestinations',
                  'contactSyncBlocked',
                  'dataBackupBlocked',
                  'deviceComplianceRequired',
                  'disableAppPinIfDevicePinIsSet',
                  'fingerprintBlocked',
                  'managedBrowser',
                  'managedBrowserToOpenLinksRequired',
                  'maximumPinRetries',
                  'minimumPinLength',
                  'minimumRequiredAppVersion',
                  'minimumRequiredOsVersion',
                  'minimumWarningAppVersion',
                  'minimumWarningOsVersion',
                  'organizationalCredentialsRequired',
                  'periodBeforePinReset',
                  'periodOfflineBeforeAccessCheck',
                  'periodOfflineBeforeWipeIsEnforced',
                  'periodOnlineBeforeAccessCheck',
                  'pinCharacterSet',
                  'pinRequired',
                  'printBlocked',
                  'saveAsBlocked',
                  'simplePinBlocked',
                  'isAssigned',
                  'customBrowserDisplayName',
                  'customBrowserPackageId',
                  'deployedAppCount',
                  'disableAppEncryptionIfDeviceEncryptionIsEnabled',
                  'encryptAppData',
                  'minimumRequiredPatchVersion',
                  'minimumWarningPatchVersion',
                  'screenCaptureBlocked',
                  'assignments',
                  'apps',
                  'deploymentSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'apps', 'deploymentSummary']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementAndroidManagedAppProtections = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/androidManagedAppProtections',
    tags: ['deviceAppManagement.androidManagedAppProtection'],
    summary:
      'Create new navigation property to androidManagedAppProtections for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphAndroidManagedAppProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementAndroidManagedAppProtectionsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/androidManagedAppProtections/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}',
    tags: ['deviceAppManagement.androidManagedAppProtection'],
    summary: 'Get androidManagedAppProtections from deviceAppManagement',
    description: 'Android managed app policies.',
  })
  .input(
    z.object({
      'androidManagedAppProtection-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                  'allowedDataStorageLocations',
                  'allowedInboundDataTransferSources',
                  'allowedOutboundClipboardSharingLevel',
                  'allowedOutboundDataTransferDestinations',
                  'contactSyncBlocked',
                  'dataBackupBlocked',
                  'deviceComplianceRequired',
                  'disableAppPinIfDevicePinIsSet',
                  'fingerprintBlocked',
                  'managedBrowser',
                  'managedBrowserToOpenLinksRequired',
                  'maximumPinRetries',
                  'minimumPinLength',
                  'minimumRequiredAppVersion',
                  'minimumRequiredOsVersion',
                  'minimumWarningAppVersion',
                  'minimumWarningOsVersion',
                  'organizationalCredentialsRequired',
                  'periodBeforePinReset',
                  'periodOfflineBeforeAccessCheck',
                  'periodOfflineBeforeWipeIsEnforced',
                  'periodOnlineBeforeAccessCheck',
                  'pinCharacterSet',
                  'pinRequired',
                  'printBlocked',
                  'saveAsBlocked',
                  'simplePinBlocked',
                  'isAssigned',
                  'customBrowserDisplayName',
                  'customBrowserPackageId',
                  'deployedAppCount',
                  'disableAppEncryptionIfDeviceEncryptionIsEnabled',
                  'encryptAppData',
                  'minimumRequiredPatchVersion',
                  'minimumWarningPatchVersion',
                  'screenCaptureBlocked',
                  'assignments',
                  'apps',
                  'deploymentSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'apps', 'deploymentSummary']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}',
    tags: ['deviceAppManagement.androidManagedAppProtection'],
    summary: 'Delete navigation property androidManagedAppProtections for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'androidManagedAppProtection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}',
    tags: ['deviceAppManagement.androidManagedAppProtection'],
    summary: 'Update the navigation property androidManagedAppProtections in deviceAppManagement',
  })
  .input(z.object({ 'androidManagedAppProtection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}/apps',
      tags: ['deviceAppManagement.androidManagedAppProtection'],
      summary: 'Get apps from deviceAppManagement',
      description: 'List of apps to which the policy is deployed.',
    })
    .input(
      z.object({
        'androidManagedAppProtection-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'id desc',
                    'mobileAppIdentifier',
                    'mobileAppIdentifier desc',
                    'version',
                    'version desc',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}/apps',
      tags: ['deviceAppManagement.androidManagedAppProtection'],
      summary: 'Create new navigation property to apps for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'androidManagedAppProtection-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}/apps/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'androidManagedAppProtection-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.androidManagedAppProtection'],
      summary: 'Get apps from deviceAppManagement',
      description: 'List of apps to which the policy is deployed.',
    })
    .input(
      z.object({
        'androidManagedAppProtection-id': z.string(),
        'managedMobileApp-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.androidManagedAppProtection'],
      summary: 'Delete navigation property apps for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({ 'androidManagedAppProtection-id': z.string(), 'managedMobileApp-id': z.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.androidManagedAppProtection'],
      summary: 'Update the navigation property apps in deviceAppManagement',
    })
    .input(
      z.object({ 'androidManagedAppProtection-id': z.string(), 'managedMobileApp-id': z.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}/deploymentSummary',
      tags: ['deviceAppManagement.androidManagedAppProtection'],
      summary: 'Get deploymentSummary from deviceAppManagement',
      description: 'Navigation property to deployment summary of the configuration.',
    })
    .input(
      z.object({
        'androidManagedAppProtection-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'configurationDeployedUserCount',
                    'configurationDeploymentSummaryPerApp',
                    'displayName',
                    'lastRefreshTime',
                    'version',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}/deploymentSummary',
      tags: ['deviceAppManagement.androidManagedAppProtection'],
      summary: 'Delete navigation property deploymentSummary for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'androidManagedAppProtection-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/androidManagedAppProtections/{androidManagedAppProtection-id}/deploymentSummary',
      tags: ['deviceAppManagement.androidManagedAppProtection'],
      summary: 'Update the navigation property deploymentSummary in deviceAppManagement',
    })
    .input(z.object({ 'androidManagedAppProtection-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementDefaultManagedAppProtections = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/defaultManagedAppProtections',
    tags: ['deviceAppManagement.defaultManagedAppProtection'],
    summary: 'Get defaultManagedAppProtections from deviceAppManagement',
    description: 'Default managed app policies.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'version',
                  'version desc',
                  'allowedDataStorageLocations',
                  'allowedDataStorageLocations desc',
                  'allowedInboundDataTransferSources',
                  'allowedInboundDataTransferSources desc',
                  'allowedOutboundClipboardSharingLevel',
                  'allowedOutboundClipboardSharingLevel desc',
                  'allowedOutboundDataTransferDestinations',
                  'allowedOutboundDataTransferDestinations desc',
                  'contactSyncBlocked',
                  'contactSyncBlocked desc',
                  'dataBackupBlocked',
                  'dataBackupBlocked desc',
                  'deviceComplianceRequired',
                  'deviceComplianceRequired desc',
                  'disableAppPinIfDevicePinIsSet',
                  'disableAppPinIfDevicePinIsSet desc',
                  'fingerprintBlocked',
                  'fingerprintBlocked desc',
                  'managedBrowser',
                  'managedBrowser desc',
                  'managedBrowserToOpenLinksRequired',
                  'managedBrowserToOpenLinksRequired desc',
                  'maximumPinRetries',
                  'maximumPinRetries desc',
                  'minimumPinLength',
                  'minimumPinLength desc',
                  'minimumRequiredAppVersion',
                  'minimumRequiredAppVersion desc',
                  'minimumRequiredOsVersion',
                  'minimumRequiredOsVersion desc',
                  'minimumWarningAppVersion',
                  'minimumWarningAppVersion desc',
                  'minimumWarningOsVersion',
                  'minimumWarningOsVersion desc',
                  'organizationalCredentialsRequired',
                  'organizationalCredentialsRequired desc',
                  'periodBeforePinReset',
                  'periodBeforePinReset desc',
                  'periodOfflineBeforeAccessCheck',
                  'periodOfflineBeforeAccessCheck desc',
                  'periodOfflineBeforeWipeIsEnforced',
                  'periodOfflineBeforeWipeIsEnforced desc',
                  'periodOnlineBeforeAccessCheck',
                  'periodOnlineBeforeAccessCheck desc',
                  'pinCharacterSet',
                  'pinCharacterSet desc',
                  'pinRequired',
                  'pinRequired desc',
                  'printBlocked',
                  'printBlocked desc',
                  'saveAsBlocked',
                  'saveAsBlocked desc',
                  'simplePinBlocked',
                  'simplePinBlocked desc',
                  'appDataEncryptionType',
                  'appDataEncryptionType desc',
                  'customSettings',
                  'customSettings desc',
                  'deployedAppCount',
                  'deployedAppCount desc',
                  'disableAppEncryptionIfDeviceEncryptionIsEnabled',
                  'disableAppEncryptionIfDeviceEncryptionIsEnabled desc',
                  'encryptAppData',
                  'encryptAppData desc',
                  'faceIdBlocked',
                  'faceIdBlocked desc',
                  'minimumRequiredPatchVersion',
                  'minimumRequiredPatchVersion desc',
                  'minimumRequiredSdkVersion',
                  'minimumRequiredSdkVersion desc',
                  'minimumWarningPatchVersion',
                  'minimumWarningPatchVersion desc',
                  'screenCaptureBlocked',
                  'screenCaptureBlocked desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                  'allowedDataStorageLocations',
                  'allowedInboundDataTransferSources',
                  'allowedOutboundClipboardSharingLevel',
                  'allowedOutboundDataTransferDestinations',
                  'contactSyncBlocked',
                  'dataBackupBlocked',
                  'deviceComplianceRequired',
                  'disableAppPinIfDevicePinIsSet',
                  'fingerprintBlocked',
                  'managedBrowser',
                  'managedBrowserToOpenLinksRequired',
                  'maximumPinRetries',
                  'minimumPinLength',
                  'minimumRequiredAppVersion',
                  'minimumRequiredOsVersion',
                  'minimumWarningAppVersion',
                  'minimumWarningOsVersion',
                  'organizationalCredentialsRequired',
                  'periodBeforePinReset',
                  'periodOfflineBeforeAccessCheck',
                  'periodOfflineBeforeWipeIsEnforced',
                  'periodOnlineBeforeAccessCheck',
                  'pinCharacterSet',
                  'pinRequired',
                  'printBlocked',
                  'saveAsBlocked',
                  'simplePinBlocked',
                  'appDataEncryptionType',
                  'customSettings',
                  'deployedAppCount',
                  'disableAppEncryptionIfDeviceEncryptionIsEnabled',
                  'encryptAppData',
                  'faceIdBlocked',
                  'minimumRequiredPatchVersion',
                  'minimumRequiredSdkVersion',
                  'minimumWarningPatchVersion',
                  'screenCaptureBlocked',
                  'apps',
                  'deploymentSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'apps', 'deploymentSummary']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementDefaultManagedAppProtections = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/defaultManagedAppProtections',
    tags: ['deviceAppManagement.defaultManagedAppProtection'],
    summary:
      'Create new navigation property to defaultManagedAppProtections for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDefaultManagedAppProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementDefaultManagedAppProtectionsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/defaultManagedAppProtections/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}',
    tags: ['deviceAppManagement.defaultManagedAppProtection'],
    summary: 'Get defaultManagedAppProtections from deviceAppManagement',
    description: 'Default managed app policies.',
  })
  .input(
    z.object({
      'defaultManagedAppProtection-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                  'allowedDataStorageLocations',
                  'allowedInboundDataTransferSources',
                  'allowedOutboundClipboardSharingLevel',
                  'allowedOutboundDataTransferDestinations',
                  'contactSyncBlocked',
                  'dataBackupBlocked',
                  'deviceComplianceRequired',
                  'disableAppPinIfDevicePinIsSet',
                  'fingerprintBlocked',
                  'managedBrowser',
                  'managedBrowserToOpenLinksRequired',
                  'maximumPinRetries',
                  'minimumPinLength',
                  'minimumRequiredAppVersion',
                  'minimumRequiredOsVersion',
                  'minimumWarningAppVersion',
                  'minimumWarningOsVersion',
                  'organizationalCredentialsRequired',
                  'periodBeforePinReset',
                  'periodOfflineBeforeAccessCheck',
                  'periodOfflineBeforeWipeIsEnforced',
                  'periodOnlineBeforeAccessCheck',
                  'pinCharacterSet',
                  'pinRequired',
                  'printBlocked',
                  'saveAsBlocked',
                  'simplePinBlocked',
                  'appDataEncryptionType',
                  'customSettings',
                  'deployedAppCount',
                  'disableAppEncryptionIfDeviceEncryptionIsEnabled',
                  'encryptAppData',
                  'faceIdBlocked',
                  'minimumRequiredPatchVersion',
                  'minimumRequiredSdkVersion',
                  'minimumWarningPatchVersion',
                  'screenCaptureBlocked',
                  'apps',
                  'deploymentSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'apps', 'deploymentSummary']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}',
    tags: ['deviceAppManagement.defaultManagedAppProtection'],
    summary: 'Delete navigation property defaultManagedAppProtections for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'defaultManagedAppProtection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}',
    tags: ['deviceAppManagement.defaultManagedAppProtection'],
    summary: 'Update the navigation property defaultManagedAppProtections in deviceAppManagement',
  })
  .input(z.object({ 'defaultManagedAppProtection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}/apps',
      tags: ['deviceAppManagement.defaultManagedAppProtection'],
      summary: 'Get apps from deviceAppManagement',
      description: 'List of apps to which the policy is deployed.',
    })
    .input(
      z.object({
        'defaultManagedAppProtection-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'id desc',
                    'mobileAppIdentifier',
                    'mobileAppIdentifier desc',
                    'version',
                    'version desc',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}/apps',
      tags: ['deviceAppManagement.defaultManagedAppProtection'],
      summary: 'Create new navigation property to apps for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'defaultManagedAppProtection-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}/apps/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'defaultManagedAppProtection-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.defaultManagedAppProtection'],
      summary: 'Get apps from deviceAppManagement',
      description: 'List of apps to which the policy is deployed.',
    })
    .input(
      z.object({
        'defaultManagedAppProtection-id': z.string(),
        'managedMobileApp-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.defaultManagedAppProtection'],
      summary: 'Delete navigation property apps for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({ 'defaultManagedAppProtection-id': z.string(), 'managedMobileApp-id': z.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.defaultManagedAppProtection'],
      summary: 'Update the navigation property apps in deviceAppManagement',
    })
    .input(
      z.object({ 'defaultManagedAppProtection-id': z.string(), 'managedMobileApp-id': z.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}/deploymentSummary',
      tags: ['deviceAppManagement.defaultManagedAppProtection'],
      summary: 'Get deploymentSummary from deviceAppManagement',
      description: 'Navigation property to deployment summary of the configuration.',
    })
    .input(
      z.object({
        'defaultManagedAppProtection-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'configurationDeployedUserCount',
                    'configurationDeploymentSummaryPerApp',
                    'displayName',
                    'lastRefreshTime',
                    'version',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}/deploymentSummary',
      tags: ['deviceAppManagement.defaultManagedAppProtection'],
      summary: 'Delete navigation property deploymentSummary for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'defaultManagedAppProtection-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/defaultManagedAppProtections/{defaultManagedAppProtection-id}/deploymentSummary',
      tags: ['deviceAppManagement.defaultManagedAppProtection'],
      summary: 'Update the navigation property deploymentSummary in deviceAppManagement',
    })
    .input(z.object({ 'defaultManagedAppProtection-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementIosManagedAppProtections = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/iosManagedAppProtections',
    tags: ['deviceAppManagement.iosManagedAppProtection'],
    summary: 'Get iosManagedAppProtections from deviceAppManagement',
    description: 'iOS managed app policies.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'version',
                  'version desc',
                  'allowedDataStorageLocations',
                  'allowedDataStorageLocations desc',
                  'allowedInboundDataTransferSources',
                  'allowedInboundDataTransferSources desc',
                  'allowedOutboundClipboardSharingLevel',
                  'allowedOutboundClipboardSharingLevel desc',
                  'allowedOutboundDataTransferDestinations',
                  'allowedOutboundDataTransferDestinations desc',
                  'contactSyncBlocked',
                  'contactSyncBlocked desc',
                  'dataBackupBlocked',
                  'dataBackupBlocked desc',
                  'deviceComplianceRequired',
                  'deviceComplianceRequired desc',
                  'disableAppPinIfDevicePinIsSet',
                  'disableAppPinIfDevicePinIsSet desc',
                  'fingerprintBlocked',
                  'fingerprintBlocked desc',
                  'managedBrowser',
                  'managedBrowser desc',
                  'managedBrowserToOpenLinksRequired',
                  'managedBrowserToOpenLinksRequired desc',
                  'maximumPinRetries',
                  'maximumPinRetries desc',
                  'minimumPinLength',
                  'minimumPinLength desc',
                  'minimumRequiredAppVersion',
                  'minimumRequiredAppVersion desc',
                  'minimumRequiredOsVersion',
                  'minimumRequiredOsVersion desc',
                  'minimumWarningAppVersion',
                  'minimumWarningAppVersion desc',
                  'minimumWarningOsVersion',
                  'minimumWarningOsVersion desc',
                  'organizationalCredentialsRequired',
                  'organizationalCredentialsRequired desc',
                  'periodBeforePinReset',
                  'periodBeforePinReset desc',
                  'periodOfflineBeforeAccessCheck',
                  'periodOfflineBeforeAccessCheck desc',
                  'periodOfflineBeforeWipeIsEnforced',
                  'periodOfflineBeforeWipeIsEnforced desc',
                  'periodOnlineBeforeAccessCheck',
                  'periodOnlineBeforeAccessCheck desc',
                  'pinCharacterSet',
                  'pinCharacterSet desc',
                  'pinRequired',
                  'pinRequired desc',
                  'printBlocked',
                  'printBlocked desc',
                  'saveAsBlocked',
                  'saveAsBlocked desc',
                  'simplePinBlocked',
                  'simplePinBlocked desc',
                  'isAssigned',
                  'isAssigned desc',
                  'appDataEncryptionType',
                  'appDataEncryptionType desc',
                  'customBrowserProtocol',
                  'customBrowserProtocol desc',
                  'deployedAppCount',
                  'deployedAppCount desc',
                  'faceIdBlocked',
                  'faceIdBlocked desc',
                  'minimumRequiredSdkVersion',
                  'minimumRequiredSdkVersion desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                  'allowedDataStorageLocations',
                  'allowedInboundDataTransferSources',
                  'allowedOutboundClipboardSharingLevel',
                  'allowedOutboundDataTransferDestinations',
                  'contactSyncBlocked',
                  'dataBackupBlocked',
                  'deviceComplianceRequired',
                  'disableAppPinIfDevicePinIsSet',
                  'fingerprintBlocked',
                  'managedBrowser',
                  'managedBrowserToOpenLinksRequired',
                  'maximumPinRetries',
                  'minimumPinLength',
                  'minimumRequiredAppVersion',
                  'minimumRequiredOsVersion',
                  'minimumWarningAppVersion',
                  'minimumWarningOsVersion',
                  'organizationalCredentialsRequired',
                  'periodBeforePinReset',
                  'periodOfflineBeforeAccessCheck',
                  'periodOfflineBeforeWipeIsEnforced',
                  'periodOnlineBeforeAccessCheck',
                  'pinCharacterSet',
                  'pinRequired',
                  'printBlocked',
                  'saveAsBlocked',
                  'simplePinBlocked',
                  'isAssigned',
                  'appDataEncryptionType',
                  'customBrowserProtocol',
                  'deployedAppCount',
                  'faceIdBlocked',
                  'minimumRequiredSdkVersion',
                  'assignments',
                  'apps',
                  'deploymentSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'apps', 'deploymentSummary']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementIosManagedAppProtections = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/iosManagedAppProtections',
    tags: ['deviceAppManagement.iosManagedAppProtection'],
    summary: 'Create new navigation property to iosManagedAppProtections for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphIosManagedAppProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementIosManagedAppProtectionsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/iosManagedAppProtections/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}',
    tags: ['deviceAppManagement.iosManagedAppProtection'],
    summary: 'Get iosManagedAppProtections from deviceAppManagement',
    description: 'iOS managed app policies.',
  })
  .input(
    z.object({
      'iosManagedAppProtection-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                  'allowedDataStorageLocations',
                  'allowedInboundDataTransferSources',
                  'allowedOutboundClipboardSharingLevel',
                  'allowedOutboundDataTransferDestinations',
                  'contactSyncBlocked',
                  'dataBackupBlocked',
                  'deviceComplianceRequired',
                  'disableAppPinIfDevicePinIsSet',
                  'fingerprintBlocked',
                  'managedBrowser',
                  'managedBrowserToOpenLinksRequired',
                  'maximumPinRetries',
                  'minimumPinLength',
                  'minimumRequiredAppVersion',
                  'minimumRequiredOsVersion',
                  'minimumWarningAppVersion',
                  'minimumWarningOsVersion',
                  'organizationalCredentialsRequired',
                  'periodBeforePinReset',
                  'periodOfflineBeforeAccessCheck',
                  'periodOfflineBeforeWipeIsEnforced',
                  'periodOnlineBeforeAccessCheck',
                  'pinCharacterSet',
                  'pinRequired',
                  'printBlocked',
                  'saveAsBlocked',
                  'simplePinBlocked',
                  'isAssigned',
                  'appDataEncryptionType',
                  'customBrowserProtocol',
                  'deployedAppCount',
                  'faceIdBlocked',
                  'minimumRequiredSdkVersion',
                  'assignments',
                  'apps',
                  'deploymentSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'apps', 'deploymentSummary']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}',
    tags: ['deviceAppManagement.iosManagedAppProtection'],
    summary: 'Delete navigation property iosManagedAppProtections for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'iosManagedAppProtection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}',
    tags: ['deviceAppManagement.iosManagedAppProtection'],
    summary: 'Update the navigation property iosManagedAppProtections in deviceAppManagement',
  })
  .input(z.object({ 'iosManagedAppProtection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}/apps',
    tags: ['deviceAppManagement.iosManagedAppProtection'],
    summary: 'Get apps from deviceAppManagement',
    description: 'List of apps to which the policy is deployed.',
  })
  .input(
    z.object({
      'iosManagedAppProtection-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'mobileAppIdentifier',
                  'mobileAppIdentifier desc',
                  'version',
                  'version desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}/apps',
    tags: ['deviceAppManagement.iosManagedAppProtection'],
    summary: 'Create new navigation property to apps for deviceAppManagement',
    successStatus: 201,
  })
  .input(z.object({ 'iosManagedAppProtection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}/apps/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'iosManagedAppProtection-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.iosManagedAppProtection'],
      summary: 'Get apps from deviceAppManagement',
      description: 'List of apps to which the policy is deployed.',
    })
    .input(
      z.object({
        'iosManagedAppProtection-id': z.string(),
        'managedMobileApp-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.iosManagedAppProtection'],
      summary: 'Delete navigation property apps for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({ 'iosManagedAppProtection-id': z.string(), 'managedMobileApp-id': z.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.iosManagedAppProtection'],
      summary: 'Update the navigation property apps in deviceAppManagement',
    })
    .input(
      z.object({ 'iosManagedAppProtection-id': z.string(), 'managedMobileApp-id': z.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}/deploymentSummary',
      tags: ['deviceAppManagement.iosManagedAppProtection'],
      summary: 'Get deploymentSummary from deviceAppManagement',
      description: 'Navigation property to deployment summary of the configuration.',
    })
    .input(
      z.object({
        'iosManagedAppProtection-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'configurationDeployedUserCount',
                    'configurationDeploymentSummaryPerApp',
                    'displayName',
                    'lastRefreshTime',
                    'version',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}/deploymentSummary',
      tags: ['deviceAppManagement.iosManagedAppProtection'],
      summary: 'Delete navigation property deploymentSummary for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'iosManagedAppProtection-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/iosManagedAppProtections/{iosManagedAppProtection-id}/deploymentSummary',
      tags: ['deviceAppManagement.iosManagedAppProtection'],
      summary: 'Update the navigation property deploymentSummary in deviceAppManagement',
    })
    .input(z.object({ 'iosManagedAppProtection-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppPolicies = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppPolicies',
    tags: ['deviceAppManagement.managedAppPolicy'],
    summary: 'Get managedAppPolicies from deviceAppManagement',
    description: 'Managed app policies.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'version',
                  'version desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedAppPolicies = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/managedAppPolicies',
    tags: ['deviceAppManagement.managedAppPolicy'],
    summary: 'Create new navigation property to managedAppPolicies for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphManagedAppPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppPoliciesCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppPoliciesManagedAppPolicyId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppPolicies/{managedAppPolicy-id}',
    tags: ['deviceAppManagement.managedAppPolicy'],
    summary: 'Get managedAppPolicies from deviceAppManagement',
    description: 'Managed app policies.',
  })
  .input(
    z.object({
      'managedAppPolicy-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedAppPoliciesManagedAppPolicyId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/managedAppPolicies/{managedAppPolicy-id}',
    tags: ['deviceAppManagement.managedAppPolicy'],
    summary: 'Delete navigation property managedAppPolicies for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'managedAppPolicy-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedAppPoliciesManagedAppPolicyId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/managedAppPolicies/{managedAppPolicy-id}',
    tags: ['deviceAppManagement.managedAppPolicy'],
    summary: 'Update the navigation property managedAppPolicies in deviceAppManagement',
  })
  .input(z.object({ 'managedAppPolicy-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedAppPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/managedAppPolicies/{managedAppPolicy-id}/microsoft.graph.targetApps',
      tags: ['deviceAppManagement.Actions'],
      summary: 'Invoke action targetApps',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'managedAppPolicy-id': z.string(),
        apps: z
          .array(z.union([MicrosoftGraphManagedMobileAppSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrations = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppRegistrations',
    tags: ['deviceAppManagement.managedAppRegistration'],
    summary: 'Get managedAppRegistrations from deviceAppManagement',
    description: 'The managed app registrations.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'appIdentifier',
                  'appIdentifier desc',
                  'applicationVersion',
                  'applicationVersion desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'deviceName',
                  'deviceName desc',
                  'deviceTag',
                  'deviceTag desc',
                  'deviceType',
                  'deviceType desc',
                  'flaggedReasons',
                  'flaggedReasons desc',
                  'lastSyncDateTime',
                  'lastSyncDateTime desc',
                  'managementSdkVersion',
                  'managementSdkVersion desc',
                  'platformVersion',
                  'platformVersion desc',
                  'userId',
                  'userId desc',
                  'version',
                  'version desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'appIdentifier',
                  'applicationVersion',
                  'createdDateTime',
                  'deviceName',
                  'deviceTag',
                  'deviceType',
                  'flaggedReasons',
                  'lastSyncDateTime',
                  'managementSdkVersion',
                  'platformVersion',
                  'userId',
                  'version',
                  'appliedPolicies',
                  'intendedPolicies',
                  'operations',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'appliedPolicies', 'intendedPolicies', 'operations']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedAppRegistrations = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/managedAppRegistrations',
    tags: ['deviceAppManagement.managedAppRegistration'],
    summary: 'Create new navigation property to managedAppRegistrations for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphManagedAppRegistrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppRegistrations/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsMicrosoftGraphGetUserIdsWithFlaggedAppRegistration =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedAppRegistrations/microsoft.graph.getUserIdsWithFlaggedAppRegistration()',
      tags: ['deviceAppManagement.Functions'],
      summary: 'Invoke function getUserIdsWithFlaggedAppRegistration',
    })
    .input(
      z.object({
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}',
    tags: ['deviceAppManagement.managedAppRegistration'],
    summary: 'Get managedAppRegistrations from deviceAppManagement',
    description: 'The managed app registrations.',
  })
  .input(
    z.object({
      'managedAppRegistration-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'appIdentifier',
                  'applicationVersion',
                  'createdDateTime',
                  'deviceName',
                  'deviceTag',
                  'deviceType',
                  'flaggedReasons',
                  'lastSyncDateTime',
                  'managementSdkVersion',
                  'platformVersion',
                  'userId',
                  'version',
                  'appliedPolicies',
                  'intendedPolicies',
                  'operations',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'appliedPolicies', 'intendedPolicies', 'operations']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}',
    tags: ['deviceAppManagement.managedAppRegistration'],
    summary: 'Delete navigation property managedAppRegistrations for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'managedAppRegistration-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}',
    tags: ['deviceAppManagement.managedAppRegistration'],
    summary: 'Update the navigation property managedAppRegistrations in deviceAppManagement',
  })
  .input(z.object({ 'managedAppRegistration-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/appliedPolicies',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Get appliedPolicies from deviceAppManagement',
      description:
        'Zero or more policys already applied on the registered app when it last synchronized with managment service.',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'id desc',
                    'createdDateTime',
                    'createdDateTime desc',
                    'description',
                    'description desc',
                    'displayName',
                    'displayName desc',
                    'lastModifiedDateTime',
                    'lastModifiedDateTime desc',
                    'version',
                    'version desc',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'createdDateTime',
                    'description',
                    'displayName',
                    'lastModifiedDateTime',
                    'version',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/appliedPolicies',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Create new navigation property to appliedPolicies for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'managedAppRegistration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/appliedPolicies/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/appliedPolicies/{managedAppPolicy-id}',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Get appliedPolicies from deviceAppManagement',
      description:
        'Zero or more policys already applied on the registered app when it last synchronized with managment service.',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        'managedAppPolicy-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'createdDateTime',
                    'description',
                    'displayName',
                    'lastModifiedDateTime',
                    'version',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/appliedPolicies/{managedAppPolicy-id}',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Delete navigation property appliedPolicies for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'managedAppRegistration-id': z.string(), 'managedAppPolicy-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/appliedPolicies/{managedAppPolicy-id}',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Update the navigation property appliedPolicies in deviceAppManagement',
    })
    .input(z.object({ 'managedAppRegistration-id': z.string(), 'managedAppPolicy-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/appliedPolicies/{managedAppPolicy-id}/microsoft.graph.targetApps',
      tags: ['deviceAppManagement.Actions'],
      summary: 'Invoke action targetApps',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        'managedAppPolicy-id': z.string(),
        apps: z
          .array(z.union([MicrosoftGraphManagedMobileAppSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/intendedPolicies',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Get intendedPolicies from deviceAppManagement',
      description: 'Zero or more policies admin intended for the app as of now.',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'id desc',
                    'createdDateTime',
                    'createdDateTime desc',
                    'description',
                    'description desc',
                    'displayName',
                    'displayName desc',
                    'lastModifiedDateTime',
                    'lastModifiedDateTime desc',
                    'version',
                    'version desc',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'createdDateTime',
                    'description',
                    'displayName',
                    'lastModifiedDateTime',
                    'version',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/intendedPolicies',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Create new navigation property to intendedPolicies for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'managedAppRegistration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/intendedPolicies/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/intendedPolicies/{managedAppPolicy-id}',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Get intendedPolicies from deviceAppManagement',
      description: 'Zero or more policies admin intended for the app as of now.',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        'managedAppPolicy-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'createdDateTime',
                    'description',
                    'displayName',
                    'lastModifiedDateTime',
                    'version',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/intendedPolicies/{managedAppPolicy-id}',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Delete navigation property intendedPolicies for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'managedAppRegistration-id': z.string(), 'managedAppPolicy-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/intendedPolicies/{managedAppPolicy-id}',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Update the navigation property intendedPolicies in deviceAppManagement',
    })
    .input(z.object({ 'managedAppRegistration-id': z.string(), 'managedAppPolicy-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/intendedPolicies/{managedAppPolicy-id}/microsoft.graph.targetApps',
      tags: ['deviceAppManagement.Actions'],
      summary: 'Invoke action targetApps',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        'managedAppPolicy-id': z.string(),
        apps: z
          .array(z.union([MicrosoftGraphManagedMobileAppSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/operations',
    tags: ['deviceAppManagement.managedAppRegistration'],
    summary: 'Get operations from deviceAppManagement',
    description: 'Zero or more long running operations triggered on the app registration.',
  })
  .input(
    z.object({
      'managedAppRegistration-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'state',
                  'state desc',
                  'version',
                  'version desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'displayName', 'lastModifiedDateTime', 'state', 'version']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/operations',
    tags: ['deviceAppManagement.managedAppRegistration'],
    summary: 'Create new navigation property to operations for deviceAppManagement',
    successStatus: 201,
  })
  .input(z.object({ 'managedAppRegistration-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/operations/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/operations/{managedAppOperation-id}',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Get operations from deviceAppManagement',
      description: 'Zero or more long running operations triggered on the app registration.',
    })
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        'managedAppOperation-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'displayName', 'lastModifiedDateTime', 'state', 'version']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/operations/{managedAppOperation-id}',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Delete navigation property operations for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({ 'managedAppRegistration-id': z.string(), 'managedAppOperation-id': z.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/managedAppRegistrations/{managedAppRegistration-id}/operations/{managedAppOperation-id}',
      tags: ['deviceAppManagement.managedAppRegistration'],
      summary: 'Update the navigation property operations in deviceAppManagement',
    })
    .input(
      z.object({ 'managedAppRegistration-id': z.string(), 'managedAppOperation-id': z.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppStatuses = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppStatuses',
    tags: ['deviceAppManagement.managedAppStatus'],
    summary: 'Get managedAppStatuses from deviceAppManagement',
    description: 'The managed app statuses.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'displayName',
                  'displayName desc',
                  'version',
                  'version desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'displayName', 'version']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedAppStatuses = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/managedAppStatuses',
    tags: ['deviceAppManagement.managedAppStatus'],
    summary: 'Create new navigation property to managedAppStatuses for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphManagedAppStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppStatusesCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppStatuses/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedAppStatusesManagedAppStatusId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedAppStatuses/{managedAppStatus-id}',
    tags: ['deviceAppManagement.managedAppStatus'],
    summary: 'Get managedAppStatuses from deviceAppManagement',
    description: 'The managed app statuses.',
  })
  .input(
    z.object({
      'managedAppStatus-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'displayName', 'version']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedAppStatusesManagedAppStatusId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/managedAppStatuses/{managedAppStatus-id}',
    tags: ['deviceAppManagement.managedAppStatus'],
    summary: 'Delete navigation property managedAppStatuses for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'managedAppStatus-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedAppStatusesManagedAppStatusId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/managedAppStatuses/{managedAppStatus-id}',
    tags: ['deviceAppManagement.managedAppStatus'],
    summary: 'Update the navigation property managedAppStatuses in deviceAppManagement',
  })
  .input(z.object({ 'managedAppStatus-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooks = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Get managedEBooks from deviceAppManagement',
    description: 'The Managed eBook.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'informationUrl',
                  'informationUrl desc',
                  'largeCover',
                  'largeCover desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'privacyInformationUrl',
                  'privacyInformationUrl desc',
                  'publishedDateTime',
                  'publishedDateTime desc',
                  'publisher',
                  'publisher desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'informationUrl',
                  'largeCover',
                  'lastModifiedDateTime',
                  'privacyInformationUrl',
                  'publishedDateTime',
                  'publisher',
                  'assignments',
                  'deviceStates',
                  'installSummary',
                  'userStateSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['*', 'assignments', 'deviceStates', 'installSummary', 'userStateSummary']),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedEBooks = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/managedEBooks',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Create new navigation property to managedEBooks for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphManagedEBookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Get managedEBooks from deviceAppManagement',
    description: 'The Managed eBook.',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'informationUrl',
                  'largeCover',
                  'lastModifiedDateTime',
                  'privacyInformationUrl',
                  'publishedDateTime',
                  'publisher',
                  'assignments',
                  'deviceStates',
                  'installSummary',
                  'userStateSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['*', 'assignments', 'deviceStates', 'installSummary', 'userStateSummary']),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedEBooksManagedEBookId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Delete navigation property managedEBooks for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'managedEBook-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedEBooksManagedEBookId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Update the navigation property managedEBooks in deviceAppManagement',
  })
  .input(z.object({ 'managedEBook-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdAssignments = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/assignments',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Get assignments from deviceAppManagement',
    description: 'The list of assignments for this eBook.',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'installIntent',
                  'installIntent desc',
                  'target',
                  'target desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'installIntent', 'target']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedEBooksManagedEBookIdAssignments = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/assignments',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Create new navigation property to assignments for deviceAppManagement',
    successStatus: 201,
  })
  .input(z.object({ 'managedEBook-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/assignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/assignments/{managedEBookAssignment-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Get assignments from deviceAppManagement',
      description: 'The list of assignments for this eBook.',
    })
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'managedEBookAssignment-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'installIntent', 'target']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/assignments/{managedEBookAssignment-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Delete navigation property assignments for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'managedEBook-id': z.string(), 'managedEBookAssignment-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/assignments/{managedEBookAssignment-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Update the navigation property assignments in deviceAppManagement',
    })
    .input(z.object({ 'managedEBook-id': z.string(), 'managedEBookAssignment-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/deviceStates',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Get deviceStates from deviceAppManagement',
    description: 'The list of installation states for this eBook.',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'deviceId',
                  'deviceId desc',
                  'deviceName',
                  'deviceName desc',
                  'errorCode',
                  'errorCode desc',
                  'installState',
                  'installState desc',
                  'lastSyncDateTime',
                  'lastSyncDateTime desc',
                  'osDescription',
                  'osDescription desc',
                  'osVersion',
                  'osVersion desc',
                  'userName',
                  'userName desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'deviceId',
                  'deviceName',
                  'errorCode',
                  'installState',
                  'lastSyncDateTime',
                  'osDescription',
                  'osVersion',
                  'userName',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/deviceStates',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Create new navigation property to deviceStates for deviceAppManagement',
    successStatus: 201,
  })
  .input(z.object({ 'managedEBook-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/deviceStates/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/deviceStates/{deviceInstallState-id}',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Get deviceStates from deviceAppManagement',
    description: 'The list of installation states for this eBook.',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      'deviceInstallState-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'deviceId',
                  'deviceName',
                  'errorCode',
                  'installState',
                  'lastSyncDateTime',
                  'osDescription',
                  'osVersion',
                  'userName',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/deviceStates/{deviceInstallState-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Delete navigation property deviceStates for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'managedEBook-id': z.string(), 'deviceInstallState-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/deviceStates/{deviceInstallState-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Update the navigation property deviceStates in deviceAppManagement',
    })
    .input(z.object({ 'managedEBook-id': z.string(), 'deviceInstallState-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/installSummary',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Get installSummary from deviceAppManagement',
    description: 'Mobile App Install Summary.',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'failedDeviceCount',
                  'failedUserCount',
                  'installedDeviceCount',
                  'installedUserCount',
                  'notInstalledDeviceCount',
                  'notInstalledUserCount',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/installSummary',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Delete navigation property installSummary for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'managedEBook-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/installSummary',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Update the navigation property installSummary in deviceAppManagement',
  })
  .input(z.object({ 'managedEBook-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedEBooksManagedEBookIdMicrosoftGraphAssign = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/microsoft.graph.assign',
    tags: ['deviceAppManagement.Actions'],
    summary: 'Invoke action assign',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      managedEBookAssignments: z
        .array(z.union([MicrosoftGraphManagedEBookAssignmentSchema, z.object({}).nullable()]))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Get userStateSummary from deviceAppManagement',
    description: 'The list of installation states for this eBook.',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'failedDeviceCount',
                  'failedDeviceCount desc',
                  'installedDeviceCount',
                  'installedDeviceCount desc',
                  'notInstalledDeviceCount',
                  'notInstalledDeviceCount desc',
                  'userName',
                  'userName desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'failedDeviceCount',
                  'installedDeviceCount',
                  'notInstalledDeviceCount',
                  'userName',
                  'deviceStates',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'deviceStates']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary',
    tags: ['deviceAppManagement.managedEBook'],
    summary: 'Create new navigation property to userStateSummary for deviceAppManagement',
    successStatus: 201,
  })
  .input(z.object({ 'managedEBook-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'managedEBook-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/{userInstallStateSummary-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Get userStateSummary from deviceAppManagement',
      description: 'The list of installation states for this eBook.',
    })
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'userInstallStateSummary-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'failedDeviceCount',
                    'installedDeviceCount',
                    'notInstalledDeviceCount',
                    'userName',
                    'deviceStates',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['*', 'deviceStates']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/{userInstallStateSummary-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Delete navigation property userStateSummary for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'managedEBook-id': z.string(), 'userInstallStateSummary-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/{userInstallStateSummary-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Update the navigation property userStateSummary in deviceAppManagement',
    })
    .input(z.object({ 'managedEBook-id': z.string(), 'userInstallStateSummary-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStates =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/{userInstallStateSummary-id}/deviceStates',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Get deviceStates from deviceAppManagement',
      description: 'The install state of the eBook.',
    })
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'userInstallStateSummary-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'id desc',
                    'deviceId',
                    'deviceId desc',
                    'deviceName',
                    'deviceName desc',
                    'errorCode',
                    'errorCode desc',
                    'installState',
                    'installState desc',
                    'lastSyncDateTime',
                    'lastSyncDateTime desc',
                    'osDescription',
                    'osDescription desc',
                    'osVersion',
                    'osVersion desc',
                    'userName',
                    'userName desc',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'deviceId',
                    'deviceName',
                    'errorCode',
                    'installState',
                    'lastSyncDateTime',
                    'osDescription',
                    'osVersion',
                    'userName',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStates =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/{userInstallStateSummary-id}/deviceStates',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Create new navigation property to deviceStates for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'managedEBook-id': z.string(), 'userInstallStateSummary-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/{userInstallStateSummary-id}/deviceStates/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'userInstallStateSummary-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/{userInstallStateSummary-id}/deviceStates/{deviceInstallState-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Get deviceStates from deviceAppManagement',
      description: 'The install state of the eBook.',
    })
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'userInstallStateSummary-id': z.string(),
        'deviceInstallState-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'deviceId',
                    'deviceName',
                    'errorCode',
                    'installState',
                    'lastSyncDateTime',
                    'osDescription',
                    'osVersion',
                    'userName',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/{userInstallStateSummary-id}/deviceStates/{deviceInstallState-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Delete navigation property deviceStates for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'userInstallStateSummary-id': z.string(),
        'deviceInstallState-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/managedEBooks/{managedEBook-id}/userStateSummary/{userInstallStateSummary-id}/deviceStates/{deviceInstallState-id}',
      tags: ['deviceAppManagement.managedEBook'],
      summary: 'Update the navigation property deviceStates in deviceAppManagement',
    })
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'userInstallStateSummary-id': z.string(),
        'deviceInstallState-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMdmWindowsInformationProtectionPolicies = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mdmWindowsInformationProtectionPolicies',
    tags: ['deviceAppManagement.mdmWindowsInformationProtectionPolicy'],
    summary: 'Get mdmWindowsInformationProtectionPolicies from deviceAppManagement',
    description:
      'Windows information protection for apps running on devices which are MDM enrolled.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'version',
                  'version desc',
                  'azureRightsManagementServicesAllowed',
                  'azureRightsManagementServicesAllowed desc',
                  'dataRecoveryCertificate',
                  'dataRecoveryCertificate desc',
                  'enforcementLevel',
                  'enforcementLevel desc',
                  'enterpriseDomain',
                  'enterpriseDomain desc',
                  'enterpriseInternalProxyServers',
                  'enterpriseInternalProxyServers desc',
                  'enterpriseIPRanges',
                  'enterpriseIPRanges desc',
                  'enterpriseIPRangesAreAuthoritative',
                  'enterpriseIPRangesAreAuthoritative desc',
                  'enterpriseNetworkDomainNames',
                  'enterpriseNetworkDomainNames desc',
                  'enterpriseProtectedDomainNames',
                  'enterpriseProtectedDomainNames desc',
                  'enterpriseProxiedDomains',
                  'enterpriseProxiedDomains desc',
                  'enterpriseProxyServers',
                  'enterpriseProxyServers desc',
                  'enterpriseProxyServersAreAuthoritative',
                  'enterpriseProxyServersAreAuthoritative desc',
                  'exemptApps',
                  'exemptApps desc',
                  'iconsVisible',
                  'iconsVisible desc',
                  'indexingEncryptedStoresOrItemsBlocked',
                  'indexingEncryptedStoresOrItemsBlocked desc',
                  'isAssigned',
                  'isAssigned desc',
                  'neutralDomainResources',
                  'neutralDomainResources desc',
                  'protectedApps',
                  'protectedApps desc',
                  'protectionUnderLockConfigRequired',
                  'protectionUnderLockConfigRequired desc',
                  'revokeOnUnenrollDisabled',
                  'revokeOnUnenrollDisabled desc',
                  'rightsManagementServicesTemplateId',
                  'rightsManagementServicesTemplateId desc',
                  'smbAutoEncryptedFileExtensions',
                  'smbAutoEncryptedFileExtensions desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                  'azureRightsManagementServicesAllowed',
                  'dataRecoveryCertificate',
                  'enforcementLevel',
                  'enterpriseDomain',
                  'enterpriseInternalProxyServers',
                  'enterpriseIPRanges',
                  'enterpriseIPRangesAreAuthoritative',
                  'enterpriseNetworkDomainNames',
                  'enterpriseProtectedDomainNames',
                  'enterpriseProxiedDomains',
                  'enterpriseProxyServers',
                  'enterpriseProxyServersAreAuthoritative',
                  'exemptApps',
                  'iconsVisible',
                  'indexingEncryptedStoresOrItemsBlocked',
                  'isAssigned',
                  'neutralDomainResources',
                  'protectedApps',
                  'protectionUnderLockConfigRequired',
                  'revokeOnUnenrollDisabled',
                  'rightsManagementServicesTemplateId',
                  'smbAutoEncryptedFileExtensions',
                  'assignments',
                  'exemptAppLockerFiles',
                  'protectedAppLockerFiles',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMdmWindowsInformationProtectionPolicies = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/mdmWindowsInformationProtectionPolicies',
    tags: ['deviceAppManagement.mdmWindowsInformationProtectionPolicy'],
    summary:
      'Create new navigation property to mdmWindowsInformationProtectionPolicies for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMdmWindowsInformationProtectionPoliciesCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mdmWindowsInformationProtectionPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mdmWindowsInformationProtectionPolicies/{mdmWindowsInformationProtectionPolicy-id}',
      tags: ['deviceAppManagement.mdmWindowsInformationProtectionPolicy'],
      summary: 'Get mdmWindowsInformationProtectionPolicies from deviceAppManagement',
      description:
        'Windows information protection for apps running on devices which are MDM enrolled.',
    })
    .input(
      z.object({
        'mdmWindowsInformationProtectionPolicy-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'createdDateTime',
                    'description',
                    'displayName',
                    'lastModifiedDateTime',
                    'version',
                    'azureRightsManagementServicesAllowed',
                    'dataRecoveryCertificate',
                    'enforcementLevel',
                    'enterpriseDomain',
                    'enterpriseInternalProxyServers',
                    'enterpriseIPRanges',
                    'enterpriseIPRangesAreAuthoritative',
                    'enterpriseNetworkDomainNames',
                    'enterpriseProtectedDomainNames',
                    'enterpriseProxiedDomains',
                    'enterpriseProxyServers',
                    'enterpriseProxyServersAreAuthoritative',
                    'exemptApps',
                    'iconsVisible',
                    'indexingEncryptedStoresOrItemsBlocked',
                    'isAssigned',
                    'neutralDomainResources',
                    'protectedApps',
                    'protectionUnderLockConfigRequired',
                    'revokeOnUnenrollDisabled',
                    'rightsManagementServicesTemplateId',
                    'smbAutoEncryptedFileExtensions',
                    'assignments',
                    'exemptAppLockerFiles',
                    'protectedAppLockerFiles',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/mdmWindowsInformationProtectionPolicies/{mdmWindowsInformationProtectionPolicy-id}',
      tags: ['deviceAppManagement.mdmWindowsInformationProtectionPolicy'],
      summary:
        'Delete navigation property mdmWindowsInformationProtectionPolicies for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'mdmWindowsInformationProtectionPolicy-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/mdmWindowsInformationProtectionPolicies/{mdmWindowsInformationProtectionPolicy-id}',
      tags: ['deviceAppManagement.mdmWindowsInformationProtectionPolicy'],
      summary:
        'Update the navigation property mdmWindowsInformationProtectionPolicies in deviceAppManagement',
    })
    .input(z.object({ 'mdmWindowsInformationProtectionPolicy-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMicrosoftGraphSyncMicrosoftStoreForBusinessApps = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/microsoft.graph.syncMicrosoftStoreForBusinessApps',
    tags: ['deviceAppManagement.Actions'],
    summary: 'Invoke action syncMicrosoftStoreForBusinessApps',
    description: 'Syncs Intune account with Microsoft Store For Business',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppCategories = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileAppCategories',
    tags: ['deviceAppManagement.mobileAppCategory'],
    summary: 'Get mobileAppCategories from deviceAppManagement',
    description: 'The mobile app categories.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'displayName', 'lastModifiedDateTime']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMobileAppCategories = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/mobileAppCategories',
    tags: ['deviceAppManagement.mobileAppCategory'],
    summary: 'Create new navigation property to mobileAppCategories for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphMobileAppCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppCategoriesCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileAppCategories/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppCategoriesMobileAppCategoryId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileAppCategories/{mobileAppCategory-id}',
    tags: ['deviceAppManagement.mobileAppCategory'],
    summary: 'Get mobileAppCategories from deviceAppManagement',
    description: 'The mobile app categories.',
  })
  .input(
    z.object({
      'mobileAppCategory-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'displayName', 'lastModifiedDateTime']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMobileAppCategoriesMobileAppCategoryId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/mobileAppCategories/{mobileAppCategory-id}',
    tags: ['deviceAppManagement.mobileAppCategory'],
    summary: 'Delete navigation property mobileAppCategories for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'mobileAppCategory-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMobileAppCategoriesMobileAppCategoryId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/mobileAppCategories/{mobileAppCategory-id}',
    tags: ['deviceAppManagement.mobileAppCategory'],
    summary: 'Update the navigation property mobileAppCategories in deviceAppManagement',
  })
  .input(z.object({ 'mobileAppCategory-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurations = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileAppConfigurations',
    tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
    summary: 'Get mobileAppConfigurations from deviceAppManagement',
    description: 'The Managed Device Mobile Application Configurations.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'targetedMobileApps',
                  'targetedMobileApps desc',
                  'version',
                  'version desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'targetedMobileApps',
                  'version',
                  'assignments',
                  'deviceStatuses',
                  'deviceStatusSummary',
                  'userStatuses',
                  'userStatusSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  '*',
                  'assignments',
                  'deviceStatuses',
                  'deviceStatusSummary',
                  'userStatuses',
                  'userStatusSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMobileAppConfigurations = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/mobileAppConfigurations',
    tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
    summary: 'Create new navigation property to mobileAppConfigurations for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileAppConfigurations/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}',
    tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
    summary: 'Get mobileAppConfigurations from deviceAppManagement',
    description: 'The Managed Device Mobile Application Configurations.',
  })
  .input(
    z.object({
      'managedDeviceMobileAppConfiguration-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'targetedMobileApps',
                  'version',
                  'assignments',
                  'deviceStatuses',
                  'deviceStatusSummary',
                  'userStatuses',
                  'userStatusSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  '*',
                  'assignments',
                  'deviceStatuses',
                  'deviceStatusSummary',
                  'userStatuses',
                  'userStatusSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Delete navigation property mobileAppConfigurations for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Update the navigation property mobileAppConfigurations in deviceAppManagement',
    })
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignments =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/assignments',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Get assignments from deviceAppManagement',
      description: 'The list of group assignemenets for app configration.',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'id desc', 'target', 'target desc']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['id', 'target'])).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignments =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/assignments',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Create new navigation property to assignments for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/assignments/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/assignments/{managedDeviceMobileAppConfigurationAssignment-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Get assignments from deviceAppManagement',
      description: 'The list of group assignemenets for app configration.',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        'managedDeviceMobileAppConfigurationAssignment-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['id', 'target'])).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/assignments/{managedDeviceMobileAppConfigurationAssignment-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Delete navigation property assignments for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        'managedDeviceMobileAppConfigurationAssignment-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/assignments/{managedDeviceMobileAppConfigurationAssignment-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Update the navigation property assignments in deviceAppManagement',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        'managedDeviceMobileAppConfigurationAssignment-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/deviceStatusSummary',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Get deviceStatusSummary from deviceAppManagement',
      description: 'App configuration device status summary.',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'configurationVersion',
                    'errorCount',
                    'failedCount',
                    'lastUpdateDateTime',
                    'notApplicableCount',
                    'pendingCount',
                    'successCount',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/deviceStatusSummary',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Delete navigation property deviceStatusSummary for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/deviceStatusSummary',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Update the navigation property deviceStatusSummary in deviceAppManagement',
    })
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatuses =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/deviceStatuses',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Get deviceStatuses from deviceAppManagement',
      description: 'List of ManagedDeviceMobileAppConfigurationDeviceStatus.',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'id desc',
                    'complianceGracePeriodExpirationDateTime',
                    'complianceGracePeriodExpirationDateTime desc',
                    'deviceDisplayName',
                    'deviceDisplayName desc',
                    'deviceModel',
                    'deviceModel desc',
                    'lastReportedDateTime',
                    'lastReportedDateTime desc',
                    'status',
                    'status desc',
                    'userName',
                    'userName desc',
                    'userPrincipalName',
                    'userPrincipalName desc',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'complianceGracePeriodExpirationDateTime',
                    'deviceDisplayName',
                    'deviceModel',
                    'lastReportedDateTime',
                    'status',
                    'userName',
                    'userPrincipalName',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatuses =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/deviceStatuses',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Create new navigation property to deviceStatuses for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/deviceStatuses/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/deviceStatuses/{managedDeviceMobileAppConfigurationDeviceStatus-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Get deviceStatuses from deviceAppManagement',
      description: 'List of ManagedDeviceMobileAppConfigurationDeviceStatus.',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        'managedDeviceMobileAppConfigurationDeviceStatus-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'complianceGracePeriodExpirationDateTime',
                    'deviceDisplayName',
                    'deviceModel',
                    'lastReportedDateTime',
                    'status',
                    'userName',
                    'userPrincipalName',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/deviceStatuses/{managedDeviceMobileAppConfigurationDeviceStatus-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Delete navigation property deviceStatuses for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        'managedDeviceMobileAppConfigurationDeviceStatus-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/deviceStatuses/{managedDeviceMobileAppConfigurationDeviceStatus-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Update the navigation property deviceStatuses in deviceAppManagement',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        'managedDeviceMobileAppConfigurationDeviceStatus-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdMicrosoftGraphAssign =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/microsoft.graph.assign',
      tags: ['deviceAppManagement.Actions'],
      summary: 'Invoke action assign',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        assignments: z
          .array(
            z.union([
              MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
              z.object({}).nullable(),
            ]),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/userStatusSummary',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Get userStatusSummary from deviceAppManagement',
      description: 'App configuration user status summary.',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'configurationVersion',
                    'errorCount',
                    'failedCount',
                    'lastUpdateDateTime',
                    'notApplicableCount',
                    'pendingCount',
                    'successCount',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/userStatusSummary',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Delete navigation property userStatusSummary for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/userStatusSummary',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Update the navigation property userStatusSummary in deviceAppManagement',
    })
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatuses =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/userStatuses',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Get userStatuses from deviceAppManagement',
      description: 'List of ManagedDeviceMobileAppConfigurationUserStatus.',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'id desc',
                    'devicesCount',
                    'devicesCount desc',
                    'lastReportedDateTime',
                    'lastReportedDateTime desc',
                    'status',
                    'status desc',
                    'userDisplayName',
                    'userDisplayName desc',
                    'userPrincipalName',
                    'userPrincipalName desc',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'devicesCount',
                    'lastReportedDateTime',
                    'status',
                    'userDisplayName',
                    'userPrincipalName',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatuses =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/userStatuses',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Create new navigation property to userStatuses for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/userStatuses/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/userStatuses/{managedDeviceMobileAppConfigurationUserStatus-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Get userStatuses from deviceAppManagement',
      description: 'List of ManagedDeviceMobileAppConfigurationUserStatus.',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        'managedDeviceMobileAppConfigurationUserStatus-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'devicesCount',
                    'lastReportedDateTime',
                    'status',
                    'userDisplayName',
                    'userPrincipalName',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/userStatuses/{managedDeviceMobileAppConfigurationUserStatus-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Delete navigation property userStatuses for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        'managedDeviceMobileAppConfigurationUserStatus-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/mobileAppConfigurations/{managedDeviceMobileAppConfiguration-id}/userStatuses/{managedDeviceMobileAppConfigurationUserStatus-id}',
      tags: ['deviceAppManagement.managedDeviceMobileAppConfiguration'],
      summary: 'Update the navigation property userStatuses in deviceAppManagement',
    })
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        'managedDeviceMobileAppConfigurationUserStatus-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileApps = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Get mobileApps from deviceAppManagement',
    description: 'The mobile apps.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'developer',
                  'developer desc',
                  'displayName',
                  'displayName desc',
                  'informationUrl',
                  'informationUrl desc',
                  'isFeatured',
                  'isFeatured desc',
                  'largeIcon',
                  'largeIcon desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'notes',
                  'notes desc',
                  'owner',
                  'owner desc',
                  'privacyInformationUrl',
                  'privacyInformationUrl desc',
                  'publisher',
                  'publisher desc',
                  'publishingState',
                  'publishingState desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'developer',
                  'displayName',
                  'informationUrl',
                  'isFeatured',
                  'largeIcon',
                  'lastModifiedDateTime',
                  'notes',
                  'owner',
                  'privacyInformationUrl',
                  'publisher',
                  'publishingState',
                  'assignments',
                  'categories',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'categories']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMobileApps = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/mobileApps',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Create new navigation property to mobileApps for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphMobileAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobApp = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/microsoft.graph.managedMobileLobApp',
    tags: ['mobileApp.managedMobileLobApp'],
    summary:
      'Get the items of type microsoft.graph.managedMobileLobApp in the microsoft.graph.mobileApp collection',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'developer',
                  'developer desc',
                  'displayName',
                  'displayName desc',
                  'informationUrl',
                  'informationUrl desc',
                  'isFeatured',
                  'isFeatured desc',
                  'largeIcon',
                  'largeIcon desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'notes',
                  'notes desc',
                  'owner',
                  'owner desc',
                  'privacyInformationUrl',
                  'privacyInformationUrl desc',
                  'publisher',
                  'publisher desc',
                  'publishingState',
                  'publishingState desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'developer',
                  'displayName',
                  'informationUrl',
                  'isFeatured',
                  'largeIcon',
                  'lastModifiedDateTime',
                  'notes',
                  'owner',
                  'privacyInformationUrl',
                  'publisher',
                  'publishingState',
                  'assignments',
                  'categories',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'categories']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobAppCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/microsoft.graph.managedMobileLobApp/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobApp = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/microsoft.graph.mobileLobApp',
    tags: ['mobileApp.mobileLobApp'],
    summary:
      'Get the items of type microsoft.graph.mobileLobApp in the microsoft.graph.mobileApp collection',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'developer',
                  'developer desc',
                  'displayName',
                  'displayName desc',
                  'informationUrl',
                  'informationUrl desc',
                  'isFeatured',
                  'isFeatured desc',
                  'largeIcon',
                  'largeIcon desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'notes',
                  'notes desc',
                  'owner',
                  'owner desc',
                  'privacyInformationUrl',
                  'privacyInformationUrl desc',
                  'publisher',
                  'publisher desc',
                  'publishingState',
                  'publishingState desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'developer',
                  'displayName',
                  'informationUrl',
                  'isFeatured',
                  'largeIcon',
                  'lastModifiedDateTime',
                  'notes',
                  'owner',
                  'privacyInformationUrl',
                  'publisher',
                  'publishingState',
                  'assignments',
                  'categories',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'categories']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobAppCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/microsoft.graph.mobileLobApp/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMobileAppId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Get mobileApps from deviceAppManagement',
    description: 'The mobile apps.',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'developer',
                  'displayName',
                  'informationUrl',
                  'isFeatured',
                  'largeIcon',
                  'lastModifiedDateTime',
                  'notes',
                  'owner',
                  'privacyInformationUrl',
                  'publisher',
                  'publishingState',
                  'assignments',
                  'categories',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'categories']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMobileAppsMobileAppId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Delete navigation property mobileApps for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'mobileApp-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMobileAppsMobileAppId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Update the navigation property mobileApps in deviceAppManagement',
  })
  .input(z.object({ 'mobileApp-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMobileAppIdAssignments = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/assignments',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Get assignments from deviceAppManagement',
    description: 'The list of group assignments for this mobile app.',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'intent',
                  'intent desc',
                  'settings',
                  'settings desc',
                  'target',
                  'target desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'intent', 'settings', 'target']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMobileAppsMobileAppIdAssignments = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/assignments',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Create new navigation property to assignments for deviceAppManagement',
    successStatus: 201,
  })
  .input(z.object({ 'mobileApp-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMobileAppIdAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/assignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/assignments/{mobileAppAssignment-id}',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Get assignments from deviceAppManagement',
    description: 'The list of group assignments for this mobile app.',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      'mobileAppAssignment-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'intent', 'settings', 'target']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/assignments/{mobileAppAssignment-id}',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Delete navigation property assignments for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'mobileApp-id': z.string(), 'mobileAppAssignment-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/assignments/{mobileAppAssignment-id}',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Update the navigation property assignments in deviceAppManagement',
  })
  .input(z.object({ 'mobileApp-id': z.string(), 'mobileAppAssignment-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMobileAppIdCategories = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/categories',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Get categories from deviceAppManagement',
    description: 'The list of categories for this app.',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'displayName', 'lastModifiedDateTime']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMobileAppIdCategoriesCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/categories/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMobileAppIdCategoriesMobileAppCategoryId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/categories/{mobileAppCategory-id}',
    tags: ['deviceAppManagement.mobileApp'],
    summary: 'Get categories from deviceAppManagement',
    description: 'The list of categories for this app.',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      'mobileAppCategory-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'displayName', 'lastModifiedDateTime']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphAssign = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/microsoft.graph.assign',
    tags: ['deviceAppManagement.Actions'],
    summary: 'Invoke action assign',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      mobileAppAssignments: z
        .array(z.union([MicrosoftGraphMobileAppAssignmentSchema, z.object({}).nullable()]))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphManagedMobileLobApp = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/microsoft.graph.managedMobileLobApp',
    tags: ['mobileApp.managedMobileLobApp'],
    summary:
      'Get the item of type microsoft.graph.mobileApp as microsoft.graph.managedMobileLobApp',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'developer',
                  'displayName',
                  'informationUrl',
                  'isFeatured',
                  'largeIcon',
                  'lastModifiedDateTime',
                  'notes',
                  'owner',
                  'privacyInformationUrl',
                  'publisher',
                  'publishingState',
                  'assignments',
                  'categories',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'categories']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphMobileLobApp = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/mobileApps/{mobileApp-id}/microsoft.graph.mobileLobApp',
    tags: ['mobileApp.mobileLobApp'],
    summary: 'Get the item of type microsoft.graph.mobileApp as microsoft.graph.mobileLobApp',
  })
  .input(
    z.object({
      'mobileApp-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'developer',
                  'displayName',
                  'informationUrl',
                  'isFeatured',
                  'largeIcon',
                  'lastModifiedDateTime',
                  'notes',
                  'owner',
                  'privacyInformationUrl',
                  'publisher',
                  'publishingState',
                  'assignments',
                  'categories',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'assignments', 'categories']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurations = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/targetedManagedAppConfigurations',
    tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
    summary: 'Get targetedManagedAppConfigurations from deviceAppManagement',
    description: 'Targeted managed app configurations.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'version',
                  'version desc',
                  'customSettings',
                  'customSettings desc',
                  'deployedAppCount',
                  'deployedAppCount desc',
                  'isAssigned',
                  'isAssigned desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                  'customSettings',
                  'deployedAppCount',
                  'isAssigned',
                  'apps',
                  'assignments',
                  'deploymentSummary',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'apps', 'assignments', 'deploymentSummary']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementTargetedManagedAppConfigurations = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/targetedManagedAppConfigurations',
    tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
    summary:
      'Create new navigation property to targetedManagedAppConfigurations for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphTargetedManagedAppConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurationsCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/targetedManagedAppConfigurations/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Get targetedManagedAppConfigurations from deviceAppManagement',
      description: 'Targeted managed app configurations.',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'createdDateTime',
                    'description',
                    'displayName',
                    'lastModifiedDateTime',
                    'version',
                    'customSettings',
                    'deployedAppCount',
                    'isAssigned',
                    'apps',
                    'assignments',
                    'deploymentSummary',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['*', 'apps', 'assignments', 'deploymentSummary']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary:
        'Delete navigation property targetedManagedAppConfigurations for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'targetedManagedAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary:
        'Update the navigation property targetedManagedAppConfigurations in deviceAppManagement',
    })
    .input(z.object({ 'targetedManagedAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdApps =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/apps',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Get apps from deviceAppManagement',
      description: 'List of apps to which the policy is deployed.',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'id desc',
                    'mobileAppIdentifier',
                    'mobileAppIdentifier desc',
                    'version',
                    'version desc',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdApps =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/apps',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Create new navigation property to apps for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'targetedManagedAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/apps/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Get apps from deviceAppManagement',
      description: 'List of apps to which the policy is deployed.',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        'managedMobileApp-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Delete navigation property apps for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        'managedMobileApp-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/apps/{managedMobileApp-id}',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Update the navigation property apps in deviceAppManagement',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        'managedMobileApp-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignments =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/assignments',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Get assignments from deviceAppManagement',
      description:
        'Navigation property to list of inclusion and exclusion groups to which the policy is deployed.',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.stringbool().exactOptional(),
        $orderby: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(z.enum(['id', 'id desc', 'target', 'target desc']))
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['id', 'target'])).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignments =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/assignments',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Create new navigation property to assignments for deviceAppManagement',
      successStatus: 201,
    })
    .input(z.object({ 'targetedManagedAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsCount =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/assignments/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/assignments/{targetedManagedAppPolicyAssignment-id}',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Get assignments from deviceAppManagement',
      description:
        'Navigation property to list of inclusion and exclusion groups to which the policy is deployed.',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        'targetedManagedAppPolicyAssignment-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['id', 'target'])).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/assignments/{targetedManagedAppPolicyAssignment-id}',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Delete navigation property assignments for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        'targetedManagedAppPolicyAssignment-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/assignments/{targetedManagedAppPolicyAssignment-id}',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Update the navigation property assignments in deviceAppManagement',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        'targetedManagedAppPolicyAssignment-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/deploymentSummary',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Get deploymentSummary from deviceAppManagement',
      description: 'Navigation property to deployment summary of the configuration.',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'configurationDeployedUserCount',
                    'configurationDeploymentSummaryPerApp',
                    'displayName',
                    'lastRefreshTime',
                    'version',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/deploymentSummary',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Delete navigation property deploymentSummary for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'targetedManagedAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/deploymentSummary',
      tags: ['deviceAppManagement.targetedManagedAppConfiguration'],
      summary: 'Update the navigation property deploymentSummary in deviceAppManagement',
    })
    .input(z.object({ 'targetedManagedAppConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdMicrosoftGraphAssign =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/microsoft.graph.assign',
      tags: ['deviceAppManagement.Actions'],
      summary: 'Invoke action assign',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        assignments: z
          .array(
            z.union([
              MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
              z.object({}).nullable(),
            ]),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdMicrosoftGraphTargetApps =
  os
    .route({
      method: 'POST',
      path: '/deviceAppManagement/targetedManagedAppConfigurations/{targetedManagedAppConfiguration-id}/microsoft.graph.targetApps',
      tags: ['deviceAppManagement.Actions'],
      summary: 'Invoke action targetApps',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'targetedManagedAppConfiguration-id': z.string(),
        appGroupType: z
          .union([MicrosoftGraphTargetedManagedAppGroupTypeSchema, z.object({}).nullable()])
          .exactOptional(),
        apps: z
          .array(z.union([MicrosoftGraphManagedMobileAppSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementVppTokens = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/vppTokens',
    tags: ['deviceAppManagement.vppToken'],
    summary: 'Get vppTokens from deviceAppManagement',
    description: 'List of Vpp tokens for this organization.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'appleId',
                  'appleId desc',
                  'automaticallyUpdateApps',
                  'automaticallyUpdateApps desc',
                  'countryOrRegion',
                  'countryOrRegion desc',
                  'expirationDateTime',
                  'expirationDateTime desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'lastSyncDateTime',
                  'lastSyncDateTime desc',
                  'lastSyncStatus',
                  'lastSyncStatus desc',
                  'organizationName',
                  'organizationName desc',
                  'state',
                  'state desc',
                  'token',
                  'token desc',
                  'vppTokenAccountType',
                  'vppTokenAccountType desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'appleId',
                  'automaticallyUpdateApps',
                  'countryOrRegion',
                  'expirationDateTime',
                  'lastModifiedDateTime',
                  'lastSyncDateTime',
                  'lastSyncStatus',
                  'organizationName',
                  'state',
                  'token',
                  'vppTokenAccountType',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementVppTokens = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/vppTokens',
    tags: ['deviceAppManagement.vppToken'],
    summary: 'Create new navigation property to vppTokens for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphVppTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementVppTokensCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/vppTokens/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementVppTokensVppTokenId = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/vppTokens/{vppToken-id}',
    tags: ['deviceAppManagement.vppToken'],
    summary: 'Get vppTokens from deviceAppManagement',
    description: 'List of Vpp tokens for this organization.',
  })
  .input(
    z.object({
      'vppToken-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'appleId',
                  'automaticallyUpdateApps',
                  'countryOrRegion',
                  'expirationDateTime',
                  'lastModifiedDateTime',
                  'lastSyncDateTime',
                  'lastSyncStatus',
                  'organizationName',
                  'state',
                  'token',
                  'vppTokenAccountType',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementVppTokensVppTokenId = os
  .route({
    method: 'DELETE',
    path: '/deviceAppManagement/vppTokens/{vppToken-id}',
    tags: ['deviceAppManagement.vppToken'],
    summary: 'Delete navigation property vppTokens for deviceAppManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'vppToken-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementVppTokensVppTokenId = os
  .route({
    method: 'PATCH',
    path: '/deviceAppManagement/vppTokens/{vppToken-id}',
    tags: ['deviceAppManagement.vppToken'],
    summary: 'Update the navigation property vppTokens in deviceAppManagement',
  })
  .input(z.object({ 'vppToken-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementVppTokensVppTokenIdMicrosoftGraphSyncLicenses = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/vppTokens/{vppToken-id}/microsoft.graph.syncLicenses',
    tags: ['deviceAppManagement.Actions'],
    summary: 'Invoke action syncLicenses',
    description: 'Syncs licenses associated with a specific appleVolumePurchaseProgramToken',
    successStatus: 201,
  })
  .input(z.object({ 'vppToken-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementWindowsInformationProtectionPolicies = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/windowsInformationProtectionPolicies',
    tags: ['deviceAppManagement.windowsInformationProtectionPolicy'],
    summary: 'Get windowsInformationProtectionPolicies from deviceAppManagement',
    description:
      'Windows information protection for apps running on devices which are not MDM enrolled.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'version',
                  'version desc',
                  'azureRightsManagementServicesAllowed',
                  'azureRightsManagementServicesAllowed desc',
                  'dataRecoveryCertificate',
                  'dataRecoveryCertificate desc',
                  'enforcementLevel',
                  'enforcementLevel desc',
                  'enterpriseDomain',
                  'enterpriseDomain desc',
                  'enterpriseInternalProxyServers',
                  'enterpriseInternalProxyServers desc',
                  'enterpriseIPRanges',
                  'enterpriseIPRanges desc',
                  'enterpriseIPRangesAreAuthoritative',
                  'enterpriseIPRangesAreAuthoritative desc',
                  'enterpriseNetworkDomainNames',
                  'enterpriseNetworkDomainNames desc',
                  'enterpriseProtectedDomainNames',
                  'enterpriseProtectedDomainNames desc',
                  'enterpriseProxiedDomains',
                  'enterpriseProxiedDomains desc',
                  'enterpriseProxyServers',
                  'enterpriseProxyServers desc',
                  'enterpriseProxyServersAreAuthoritative',
                  'enterpriseProxyServersAreAuthoritative desc',
                  'exemptApps',
                  'exemptApps desc',
                  'iconsVisible',
                  'iconsVisible desc',
                  'indexingEncryptedStoresOrItemsBlocked',
                  'indexingEncryptedStoresOrItemsBlocked desc',
                  'isAssigned',
                  'isAssigned desc',
                  'neutralDomainResources',
                  'neutralDomainResources desc',
                  'protectedApps',
                  'protectedApps desc',
                  'protectionUnderLockConfigRequired',
                  'protectionUnderLockConfigRequired desc',
                  'revokeOnUnenrollDisabled',
                  'revokeOnUnenrollDisabled desc',
                  'rightsManagementServicesTemplateId',
                  'rightsManagementServicesTemplateId desc',
                  'smbAutoEncryptedFileExtensions',
                  'smbAutoEncryptedFileExtensions desc',
                  'daysWithoutContactBeforeUnenroll',
                  'daysWithoutContactBeforeUnenroll desc',
                  'mdmEnrollmentUrl',
                  'mdmEnrollmentUrl desc',
                  'minutesOfInactivityBeforeDeviceLock',
                  'minutesOfInactivityBeforeDeviceLock desc',
                  'numberOfPastPinsRemembered',
                  'numberOfPastPinsRemembered desc',
                  'passwordMaximumAttemptCount',
                  'passwordMaximumAttemptCount desc',
                  'pinExpirationDays',
                  'pinExpirationDays desc',
                  'pinLowercaseLetters',
                  'pinLowercaseLetters desc',
                  'pinMinimumLength',
                  'pinMinimumLength desc',
                  'pinSpecialCharacters',
                  'pinSpecialCharacters desc',
                  'pinUppercaseLetters',
                  'pinUppercaseLetters desc',
                  'revokeOnMdmHandoffDisabled',
                  'revokeOnMdmHandoffDisabled desc',
                  'windowsHelloForBusinessBlocked',
                  'windowsHelloForBusinessBlocked desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                  'azureRightsManagementServicesAllowed',
                  'dataRecoveryCertificate',
                  'enforcementLevel',
                  'enterpriseDomain',
                  'enterpriseInternalProxyServers',
                  'enterpriseIPRanges',
                  'enterpriseIPRangesAreAuthoritative',
                  'enterpriseNetworkDomainNames',
                  'enterpriseProtectedDomainNames',
                  'enterpriseProxiedDomains',
                  'enterpriseProxyServers',
                  'enterpriseProxyServersAreAuthoritative',
                  'exemptApps',
                  'iconsVisible',
                  'indexingEncryptedStoresOrItemsBlocked',
                  'isAssigned',
                  'neutralDomainResources',
                  'protectedApps',
                  'protectionUnderLockConfigRequired',
                  'revokeOnUnenrollDisabled',
                  'rightsManagementServicesTemplateId',
                  'smbAutoEncryptedFileExtensions',
                  'daysWithoutContactBeforeUnenroll',
                  'mdmEnrollmentUrl',
                  'minutesOfInactivityBeforeDeviceLock',
                  'numberOfPastPinsRemembered',
                  'passwordMaximumAttemptCount',
                  'pinExpirationDays',
                  'pinLowercaseLetters',
                  'pinMinimumLength',
                  'pinSpecialCharacters',
                  'pinUppercaseLetters',
                  'revokeOnMdmHandoffDisabled',
                  'windowsHelloForBusinessBlocked',
                  'assignments',
                  'exemptAppLockerFiles',
                  'protectedAppLockerFiles',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceAppManagementWindowsInformationProtectionPolicies = os
  .route({
    method: 'POST',
    path: '/deviceAppManagement/windowsInformationProtectionPolicies',
    tags: ['deviceAppManagement.windowsInformationProtectionPolicy'],
    summary:
      'Create new navigation property to windowsInformationProtectionPolicies for deviceAppManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphWindowsInformationProtectionPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementWindowsInformationProtectionPoliciesCount = os
  .route({
    method: 'GET',
    path: '/deviceAppManagement/windowsInformationProtectionPolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId =
  os
    .route({
      method: 'GET',
      path: '/deviceAppManagement/windowsInformationProtectionPolicies/{windowsInformationProtectionPolicy-id}',
      tags: ['deviceAppManagement.windowsInformationProtectionPolicy'],
      summary: 'Get windowsInformationProtectionPolicies from deviceAppManagement',
      description:
        'Windows information protection for apps running on devices which are not MDM enrolled.',
    })
    .input(
      z.object({
        'windowsInformationProtectionPolicy-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
                    'id',
                    'createdDateTime',
                    'description',
                    'displayName',
                    'lastModifiedDateTime',
                    'version',
                    'azureRightsManagementServicesAllowed',
                    'dataRecoveryCertificate',
                    'enforcementLevel',
                    'enterpriseDomain',
                    'enterpriseInternalProxyServers',
                    'enterpriseIPRanges',
                    'enterpriseIPRangesAreAuthoritative',
                    'enterpriseNetworkDomainNames',
                    'enterpriseProtectedDomainNames',
                    'enterpriseProxiedDomains',
                    'enterpriseProxyServers',
                    'enterpriseProxyServersAreAuthoritative',
                    'exemptApps',
                    'iconsVisible',
                    'indexingEncryptedStoresOrItemsBlocked',
                    'isAssigned',
                    'neutralDomainResources',
                    'protectedApps',
                    'protectionUnderLockConfigRequired',
                    'revokeOnUnenrollDisabled',
                    'rightsManagementServicesTemplateId',
                    'smbAutoEncryptedFileExtensions',
                    'daysWithoutContactBeforeUnenroll',
                    'mdmEnrollmentUrl',
                    'minutesOfInactivityBeforeDeviceLock',
                    'numberOfPastPinsRemembered',
                    'passwordMaximumAttemptCount',
                    'pinExpirationDays',
                    'pinLowercaseLetters',
                    'pinMinimumLength',
                    'pinSpecialCharacters',
                    'pinUppercaseLetters',
                    'revokeOnMdmHandoffDisabled',
                    'windowsHelloForBusinessBlocked',
                    'assignments',
                    'exemptAppLockerFiles',
                    'protectedAppLockerFiles',
                  ]),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']),
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceAppManagement/windowsInformationProtectionPolicies/{windowsInformationProtectionPolicy-id}',
      tags: ['deviceAppManagement.windowsInformationProtectionPolicy'],
      summary:
        'Delete navigation property windowsInformationProtectionPolicies for deviceAppManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'windowsInformationProtectionPolicy-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceAppManagement/windowsInformationProtectionPolicies/{windowsInformationProtectionPolicy-id}',
      tags: ['deviceAppManagement.windowsInformationProtectionPolicy'],
      summary:
        'Update the navigation property windowsInformationProtectionPolicies in deviceAppManagement',
    })
    .input(z.object({ 'windowsInformationProtectionPolicy-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
