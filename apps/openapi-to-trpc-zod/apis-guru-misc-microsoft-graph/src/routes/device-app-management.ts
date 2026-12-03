import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAndroidManagedAppProtectionCollectionResponseSchema,
  MicrosoftGraphAndroidManagedAppProtectionSchema,
  MicrosoftGraphDefaultManagedAppProtectionCollectionResponseSchema,
  MicrosoftGraphDefaultManagedAppProtectionSchema,
  MicrosoftGraphDeviceAppManagementSchema,
  MicrosoftGraphDeviceInstallStateCollectionResponseSchema,
  MicrosoftGraphDeviceInstallStateSchema,
  MicrosoftGraphEBookInstallSummarySchema,
  MicrosoftGraphIosManagedAppProtectionCollectionResponseSchema,
  MicrosoftGraphIosManagedAppProtectionSchema,
  MicrosoftGraphManagedAppOperationCollectionResponseSchema,
  MicrosoftGraphManagedAppOperationSchema,
  MicrosoftGraphManagedAppPolicyCollectionResponseSchema,
  MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
  MicrosoftGraphManagedAppPolicySchema,
  MicrosoftGraphManagedAppRegistrationCollectionResponseSchema,
  MicrosoftGraphManagedAppRegistrationSchema,
  MicrosoftGraphManagedAppStatusCollectionResponseSchema,
  MicrosoftGraphManagedAppStatusSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentCollectionResponseSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationCollectionResponseSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusCollectionResponseSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusCollectionResponseSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
  MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema,
  MicrosoftGraphManagedEBookAssignmentCollectionResponseSchema,
  MicrosoftGraphManagedEBookAssignmentSchema,
  MicrosoftGraphManagedEBookCollectionResponseSchema,
  MicrosoftGraphManagedEBookSchema,
  MicrosoftGraphManagedMobileAppCollectionResponseSchema,
  MicrosoftGraphManagedMobileAppSchema,
  MicrosoftGraphManagedMobileLobAppCollectionResponseSchema,
  MicrosoftGraphManagedMobileLobAppSchema,
  MicrosoftGraphMdmWindowsInformationProtectionPolicyCollectionResponseSchema,
  MicrosoftGraphMdmWindowsInformationProtectionPolicySchema,
  MicrosoftGraphMobileAppAssignmentCollectionResponseSchema,
  MicrosoftGraphMobileAppAssignmentSchema,
  MicrosoftGraphMobileAppCategoryCollectionResponseSchema,
  MicrosoftGraphMobileAppCategorySchema,
  MicrosoftGraphMobileAppCollectionResponseSchema,
  MicrosoftGraphMobileAppSchema,
  MicrosoftGraphMobileLobAppCollectionResponseSchema,
  MicrosoftGraphMobileLobAppSchema,
  MicrosoftGraphTargetedManagedAppConfigurationCollectionResponseSchema,
  MicrosoftGraphTargetedManagedAppConfigurationSchema,
  MicrosoftGraphTargetedManagedAppGroupTypeSchema,
  MicrosoftGraphTargetedManagedAppPolicyAssignmentCollectionResponseSchema,
  MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
  MicrosoftGraphUserInstallStateSummaryCollectionResponseSchema,
  MicrosoftGraphUserInstallStateSummarySchema,
  MicrosoftGraphVppTokenCollectionResponseSchema,
  MicrosoftGraphVppTokenSchema,
  MicrosoftGraphWindowsInformationProtectionPolicyCollectionResponseSchema,
  MicrosoftGraphWindowsInformationProtectionPolicySchema,
} from '../components'

const t = initTRPC.create()

export const deviceAppManagementRouter = t.router({
  getDeviceAppManagement: t.procedure
    .input(
      z.object({
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceAppManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagement: t.procedure
    .input(MicrosoftGraphDeviceAppManagementSchema)
    .output(MicrosoftGraphDeviceAppManagementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtections: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'apps', 'deploymentSummary']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAndroidManagedAppProtectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementAndroidManagedAppProtections: t.procedure
    .input(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .output(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(
      z.object({
        'androidManagedAppProtection-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'apps', 'deploymentSummary']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(z.object({ 'androidManagedAppProtection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(
      z.object({
        'androidManagedAppProtection-id': z.string(),
        body: MicrosoftGraphAndroidManagedAppProtectionSchema,
      }),
    )
    .output(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps: t.procedure
    .input(
      z.object({
        'androidManagedAppProtection-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps: t.procedure
    .input(
      z.object({
        'androidManagedAppProtection-id': z.string(),
        body: MicrosoftGraphManagedMobileAppSchema,
      }),
    )
    .output(MicrosoftGraphManagedMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsCount:
    t.procedure
      .input(
        z.object({
          'androidManagedAppProtection-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'androidManagedAppProtection-id': z.string(),
          'managedMobileApp-id': z.string(),
          $select: z
            .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'androidManagedAppProtection-id': z.string(),
          'managedMobileApp-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'androidManagedAppProtection-id': z.string(),
          'managedMobileApp-id': z.string(),
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        z.object({
          'androidManagedAppProtection-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure.input(z.object({ 'androidManagedAppProtection-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        z.object({
          'androidManagedAppProtection-id': z.string(),
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtections: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'apps', 'deploymentSummary']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDefaultManagedAppProtectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementDefaultManagedAppProtections: t.procedure
    .input(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .output(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(
      z.object({
        'defaultManagedAppProtection-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'apps', 'deploymentSummary']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(z.object({ 'defaultManagedAppProtection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(
      z.object({
        'defaultManagedAppProtection-id': z.string(),
        body: MicrosoftGraphDefaultManagedAppProtectionSchema,
      }),
    )
    .output(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps: t.procedure
    .input(
      z.object({
        'defaultManagedAppProtection-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps: t.procedure
    .input(
      z.object({
        'defaultManagedAppProtection-id': z.string(),
        body: MicrosoftGraphManagedMobileAppSchema,
      }),
    )
    .output(MicrosoftGraphManagedMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsCount:
    t.procedure
      .input(
        z.object({
          'defaultManagedAppProtection-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'defaultManagedAppProtection-id': z.string(),
          'managedMobileApp-id': z.string(),
          $select: z
            .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'defaultManagedAppProtection-id': z.string(),
          'managedMobileApp-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'defaultManagedAppProtection-id': z.string(),
          'managedMobileApp-id': z.string(),
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        z.object({
          'defaultManagedAppProtection-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure.input(z.object({ 'defaultManagedAppProtection-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        z.object({
          'defaultManagedAppProtection-id': z.string(),
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementIosManagedAppProtections: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'apps', 'deploymentSummary']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIosManagedAppProtectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementIosManagedAppProtections: t.procedure
    .input(MicrosoftGraphIosManagedAppProtectionSchema)
    .output(MicrosoftGraphIosManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(
      z.object({
        'iosManagedAppProtection-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'apps', 'deploymentSummary']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIosManagedAppProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(z.object({ 'iosManagedAppProtection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(
      z.object({
        'iosManagedAppProtection-id': z.string(),
        body: MicrosoftGraphIosManagedAppProtectionSchema,
      }),
    )
    .output(MicrosoftGraphIosManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps: t.procedure
    .input(
      z.object({
        'iosManagedAppProtection-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps: t.procedure
    .input(
      z.object({
        'iosManagedAppProtection-id': z.string(),
        body: MicrosoftGraphManagedMobileAppSchema,
      }),
    )
    .output(MicrosoftGraphManagedMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsCount: t.procedure
    .input(
      z.object({
        'iosManagedAppProtection-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'iosManagedAppProtection-id': z.string(),
          'managedMobileApp-id': z.string(),
          $select: z
            .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({ 'iosManagedAppProtection-id': z.string(), 'managedMobileApp-id': z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'iosManagedAppProtection-id': z.string(),
          'managedMobileApp-id': z.string(),
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        z.object({
          'iosManagedAppProtection-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure.input(z.object({ 'iosManagedAppProtection-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        z.object({
          'iosManagedAppProtection-id': z.string(),
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppPolicies: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppPolicies: t.procedure
    .input(MicrosoftGraphManagedAppPolicySchema)
    .output(MicrosoftGraphManagedAppPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppPoliciesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(
      z.object({
        'managedAppPolicy-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(z.object({ 'managedAppPolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(
      z.object({ 'managedAppPolicy-id': z.string(), body: MicrosoftGraphManagedAppPolicySchema }),
    )
    .output(MicrosoftGraphManagedAppPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps: t.procedure
    .input(
      z.object({
        'managedAppPolicy-id': z.string(),
        apps: z
          .array(z.union([MicrosoftGraphManagedMobileAppSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrations: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appliedPolicies', 'intendedPolicies', 'operations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedAppRegistrationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrations: t.procedure
    .input(MicrosoftGraphManagedAppRegistrationSchema)
    .output(MicrosoftGraphManagedAppRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsMicrosoftGraphGetUserIdsWithFlaggedAppRegistration:
    t.procedure
      .input(
        z.object({
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({ value: z.array(z.string().nullable()).exactOptional() }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appliedPolicies', 'intendedPolicies', 'operations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedAppRegistrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(z.object({ 'managedAppRegistration-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        body: MicrosoftGraphManagedAppRegistrationSchema,
      }),
    )
    .output(MicrosoftGraphManagedAppRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies: t.procedure
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies: t.procedure
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        body: MicrosoftGraphManagedAppPolicySchema,
      }),
    )
    .output(MicrosoftGraphManagedAppPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesCount:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          'managedAppPolicy-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        z.object({ 'managedAppRegistration-id': z.string(), 'managedAppPolicy-id': z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          'managedAppPolicy-id': z.string(),
          body: MicrosoftGraphManagedAppPolicySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          'managedAppPolicy-id': z.string(),
          apps: z
            .array(z.union([MicrosoftGraphManagedMobileAppSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies: t.procedure
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          body: MicrosoftGraphManagedAppPolicySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesCount:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          'managedAppPolicy-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        z.object({ 'managedAppRegistration-id': z.string(), 'managedAppPolicy-id': z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          'managedAppPolicy-id': z.string(),
          body: MicrosoftGraphManagedAppPolicySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          'managedAppPolicy-id': z.string(),
          apps: z
            .array(z.union([MicrosoftGraphManagedMobileAppSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations: t.procedure
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'lastModifiedDateTime', 'state', 'version']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedAppOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations: t.procedure
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        body: MicrosoftGraphManagedAppOperationSchema,
      }),
    )
    .output(MicrosoftGraphManagedAppOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsCount: t.procedure
    .input(
      z.object({
        'managedAppRegistration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          'managedAppOperation-id': z.string(),
          $select: z
            .array(z.enum(['id', 'displayName', 'lastModifiedDateTime', 'state', 'version']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedAppOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        z.object({ 'managedAppRegistration-id': z.string(), 'managedAppOperation-id': z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        z.object({
          'managedAppRegistration-id': z.string(),
          'managedAppOperation-id': z.string(),
          body: MicrosoftGraphManagedAppOperationSchema,
        }),
      )
      .output(MicrosoftGraphManagedAppOperationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppStatuses: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum(['id', 'id desc', 'displayName', 'displayName desc', 'version', 'version desc']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'version']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedAppStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppStatuses: t.procedure
    .input(MicrosoftGraphManagedAppStatusSchema)
    .output(MicrosoftGraphManagedAppStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppStatusesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(
      z.object({
        'managedAppStatus-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'version']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedAppStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(z.object({ 'managedAppStatus-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(
      z.object({ 'managedAppStatus-id': z.string(), body: MicrosoftGraphManagedAppStatusSchema }),
    )
    .output(MicrosoftGraphManagedAppStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooks: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'deviceStates', 'installSummary', 'userStateSummary']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedEBookCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooks: t.procedure
    .input(MicrosoftGraphManagedEBookSchema)
    .output(MicrosoftGraphManagedEBookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'deviceStates', 'installSummary', 'userStateSummary']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedEBookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(z.object({ 'managedEBook-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(z.object({ 'managedEBook-id': z.string(), body: MicrosoftGraphManagedEBookSchema }))
    .output(MicrosoftGraphManagedEBookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignments: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'installIntent', 'target']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedEBookAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdAssignments: t.procedure
    .input(
      z.object({ 'managedEBook-id': z.string(), body: MicrosoftGraphManagedEBookAssignmentSchema }),
    )
    .output(MicrosoftGraphManagedEBookAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsCount: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'managedEBookAssignment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'installIntent', 'target']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedEBookAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId:
    t.procedure
      .input(z.object({ 'managedEBook-id': z.string(), 'managedEBookAssignment-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId:
    t.procedure
      .input(
        z.object({
          'managedEBook-id': z.string(),
          'managedEBookAssignment-id': z.string(),
          body: MicrosoftGraphManagedEBookAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphManagedEBookAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceInstallStateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates: t.procedure
    .input(
      z.object({ 'managedEBook-id': z.string(), body: MicrosoftGraphDeviceInstallStateSchema }),
    )
    .output(MicrosoftGraphDeviceInstallStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesCount: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'deviceInstallState-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceInstallStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(z.object({ 'managedEBook-id': z.string(), 'deviceInstallState-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        'deviceInstallState-id': z.string(),
        body: MicrosoftGraphDeviceInstallStateSchema,
      }),
    )
    .output(MicrosoftGraphDeviceInstallStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEBookInstallSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(z.object({ 'managedEBook-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(
      z.object({ 'managedEBook-id': z.string(), body: MicrosoftGraphEBookInstallSummarySchema }),
    )
    .output(MicrosoftGraphEBookInstallSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdMicrosoftGraphAssign: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        managedEBookAssignments: z
          .array(z.union([MicrosoftGraphManagedEBookAssignmentSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'deviceStates']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUserInstallStateSummaryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        body: MicrosoftGraphUserInstallStateSummarySchema,
      }),
    )
    .output(MicrosoftGraphUserInstallStateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryCount: t.procedure
    .input(
      z.object({
        'managedEBook-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(
        z.object({
          'managedEBook-id': z.string(),
          'userInstallStateSummary-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'deviceStates']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUserInstallStateSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(z.object({ 'managedEBook-id': z.string(), 'userInstallStateSummary-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(
        z.object({
          'managedEBook-id': z.string(),
          'userInstallStateSummary-id': z.string(),
          body: MicrosoftGraphUserInstallStateSummarySchema,
        }),
      )
      .output(MicrosoftGraphUserInstallStateSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStates:
    t.procedure
      .input(
        z.object({
          'managedEBook-id': z.string(),
          'userInstallStateSummary-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStates:
    t.procedure
      .input(
        z.object({
          'managedEBook-id': z.string(),
          'userInstallStateSummary-id': z.string(),
          body: MicrosoftGraphDeviceInstallStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesCount:
    t.procedure
      .input(
        z.object({
          'managedEBook-id': z.string(),
          'userInstallStateSummary-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        z.object({
          'managedEBook-id': z.string(),
          'userInstallStateSummary-id': z.string(),
          'deviceInstallState-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        z.object({
          'managedEBook-id': z.string(),
          'userInstallStateSummary-id': z.string(),
          'deviceInstallState-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        z.object({
          'managedEBook-id': z.string(),
          'userInstallStateSummary-id': z.string(),
          'deviceInstallState-id': z.string(),
          body: MicrosoftGraphDeviceInstallStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMdmWindowsInformationProtectionPolicies: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMdmWindowsInformationProtectionPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMdmWindowsInformationProtectionPolicies: t.procedure
    .input(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
    .output(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMdmWindowsInformationProtectionPoliciesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        z.object({
          'mdmWindowsInformationProtectionPolicy-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(z.object({ 'mdmWindowsInformationProtectionPolicy-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        z.object({
          'mdmWindowsInformationProtectionPolicy-id': z.string(),
          body: MicrosoftGraphMdmWindowsInformationProtectionPolicySchema,
        }),
      )
      .output(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMicrosoftGraphSyncMicrosoftStoreForBusinessApps: t.procedure.mutation(
    () => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    },
  ),
  getDeviceAppManagementMobileAppCategories: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'lastModifiedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileAppCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppCategories: t.procedure
    .input(MicrosoftGraphMobileAppCategorySchema)
    .output(MicrosoftGraphMobileAppCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppCategoriesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(
      z.object({
        'mobileAppCategory-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'lastModifiedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileAppCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(z.object({ 'mobileAppCategory-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(
      z.object({ 'mobileAppCategory-id': z.string(), body: MicrosoftGraphMobileAppCategorySchema }),
    )
    .output(MicrosoftGraphMobileAppCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurations: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedDeviceMobileAppConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppConfigurations: t.procedure
    .input(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
    .output(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(
      z.object({
        'managedDeviceMobileAppConfiguration-id': z.string(),
        body: MicrosoftGraphManagedDeviceMobileAppConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignments:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'target', 'target desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'target']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignments:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsCount:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          'managedDeviceMobileAppConfigurationAssignment-id': z.string(),
          $select: z
            .array(z.enum(['id', 'target']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          'managedDeviceMobileAppConfigurationAssignment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          'managedDeviceMobileAppConfigurationAssignment-id': z.string(),
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatuses:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatuses:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesCount:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          'managedDeviceMobileAppConfigurationDeviceStatus-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          'managedDeviceMobileAppConfigurationDeviceStatus-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          'managedDeviceMobileAppConfigurationDeviceStatus-id': z.string(),
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdMicrosoftGraphAssign:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(z.object({ 'managedDeviceMobileAppConfiguration-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatuses:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatuses:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesCount:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          'managedDeviceMobileAppConfigurationUserStatus-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          'managedDeviceMobileAppConfigurationUserStatus-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        z.object({
          'managedDeviceMobileAppConfiguration-id': z.string(),
          'managedDeviceMobileAppConfigurationUserStatus-id': z.string(),
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileApps: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'categories']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileApps: t.procedure
    .input(MicrosoftGraphMobileAppSchema)
    .output(MicrosoftGraphMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobApp: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'categories']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedMobileLobAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobAppCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobApp: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'categories']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileLobAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobAppCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'categories']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(z.object({ 'mobileApp-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(z.object({ 'mobileApp-id': z.string(), body: MicrosoftGraphMobileAppSchema }))
    .output(MicrosoftGraphMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignments: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'intent', 'settings', 'target']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileAppAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppsMobileAppIdAssignments: t.procedure
    .input(z.object({ 'mobileApp-id': z.string(), body: MicrosoftGraphMobileAppAssignmentSchema }))
    .output(MicrosoftGraphMobileAppAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignmentsCount: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        'mobileAppAssignment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'intent', 'settings', 'target']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileAppAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(z.object({ 'mobileApp-id': z.string(), 'mobileAppAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        'mobileAppAssignment-id': z.string(),
        body: MicrosoftGraphMobileAppAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphMobileAppAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategories: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName', 'lastModifiedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileAppCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategoriesCount: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategoriesMobileAppCategoryId: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        'mobileAppCategory-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'lastModifiedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileAppCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphAssign: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        mobileAppAssignments: z
          .array(z.union([MicrosoftGraphMobileAppAssignmentSchema, z.object({}).nullable()]))
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphManagedMobileLobApp: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'categories']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedMobileLobAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphMobileLobApp: t.procedure
    .input(
      z.object({
        'mobileApp-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'categories']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphMobileLobAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurations: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'apps', 'assignments', 'deploymentSummary']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTargetedManagedAppConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementTargetedManagedAppConfigurations: t.procedure
    .input(MicrosoftGraphTargetedManagedAppConfigurationSchema)
    .output(MicrosoftGraphTargetedManagedAppConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'apps', 'assignments', 'deploymentSummary']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(z.object({ 'targetedManagedAppConfiguration-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          body: MicrosoftGraphTargetedManagedAppConfigurationSchema,
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdApps:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdApps:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsCount:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          'managedMobileApp-id': z.string(),
          $select: z
            .array(z.enum(['id', 'mobileAppIdentifier', 'version']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          'managedMobileApp-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          'managedMobileApp-id': z.string(),
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignments:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'target', 'target desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'target']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignments:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          body: MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsCount:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          'targetedManagedAppPolicyAssignment-id': z.string(),
          $select: z
            .array(z.enum(['id', 'target']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          'targetedManagedAppPolicyAssignment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          'targetedManagedAppPolicyAssignment-id': z.string(),
          body: MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(z.object({ 'targetedManagedAppConfiguration-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(
        z.object({
          'targetedManagedAppConfiguration-id': z.string(),
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdMicrosoftGraphAssign:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdMicrosoftGraphTargetApps:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementVppTokens: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphVppTokenCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementVppTokens: t.procedure
    .input(MicrosoftGraphVppTokenSchema)
    .output(MicrosoftGraphVppTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementVppTokensCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(
      z.object({
        'vppToken-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphVppTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(z.object({ 'vppToken-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(z.object({ 'vppToken-id': z.string(), body: MicrosoftGraphVppTokenSchema }))
    .output(MicrosoftGraphVppTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementVppTokensVppTokenIdMicrosoftGraphSyncLicenses: t.procedure
    .input(z.object({ 'vppToken-id': z.string() }))
    .output(z.union([MicrosoftGraphVppTokenSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPolicies: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWindowsInformationProtectionPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementWindowsInformationProtectionPolicies: t.procedure
    .input(MicrosoftGraphWindowsInformationProtectionPolicySchema)
    .output(MicrosoftGraphWindowsInformationProtectionPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPoliciesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        z.object({
          'windowsInformationProtectionPolicy-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(z.object({ 'windowsInformationProtectionPolicy-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        z.object({
          'windowsInformationProtectionPolicy-id': z.string(),
          body: MicrosoftGraphWindowsInformationProtectionPolicySchema,
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
