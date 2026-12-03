import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'assignments', 'apps', 'deploymentSummary'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(
      v.object({
        'androidManagedAppProtection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'assignments', 'apps', 'deploymentSummary'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(v.object({ 'androidManagedAppProtection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(
      v.object({
        'androidManagedAppProtection-id': v.string(),
        body: MicrosoftGraphAndroidManagedAppProtectionSchema,
      }),
    )
    .output(MicrosoftGraphAndroidManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps: t.procedure
    .input(
      v.object({
        'androidManagedAppProtection-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'mobileAppIdentifier',
                'mobileAppIdentifier desc',
                'version',
                'version desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'mobileAppIdentifier', 'version'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps: t.procedure
    .input(
      v.object({
        'androidManagedAppProtection-id': v.string(),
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
        v.object({
          'androidManagedAppProtection-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'androidManagedAppProtection-id': v.string(),
          'managedMobileApp-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'mobileAppIdentifier', 'version'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'androidManagedAppProtection-id': v.string(),
          'managedMobileApp-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'androidManagedAppProtection-id': v.string(),
          'managedMobileApp-id': v.string(),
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
        v.object({
          'androidManagedAppProtection-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'configurationDeployedUserCount',
                  'configurationDeploymentSummaryPerApp',
                  'displayName',
                  'lastRefreshTime',
                  'version',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure.input(v.object({ 'androidManagedAppProtection-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        v.object({
          'androidManagedAppProtection-id': v.string(),
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtections: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'apps', 'deploymentSummary'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(
      v.object({
        'defaultManagedAppProtection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'apps', 'deploymentSummary'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(v.object({ 'defaultManagedAppProtection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(
      v.object({
        'defaultManagedAppProtection-id': v.string(),
        body: MicrosoftGraphDefaultManagedAppProtectionSchema,
      }),
    )
    .output(MicrosoftGraphDefaultManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps: t.procedure
    .input(
      v.object({
        'defaultManagedAppProtection-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'mobileAppIdentifier',
                'mobileAppIdentifier desc',
                'version',
                'version desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'mobileAppIdentifier', 'version'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps: t.procedure
    .input(
      v.object({
        'defaultManagedAppProtection-id': v.string(),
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
        v.object({
          'defaultManagedAppProtection-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'defaultManagedAppProtection-id': v.string(),
          'managedMobileApp-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'mobileAppIdentifier', 'version'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'defaultManagedAppProtection-id': v.string(),
          'managedMobileApp-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'defaultManagedAppProtection-id': v.string(),
          'managedMobileApp-id': v.string(),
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
        v.object({
          'defaultManagedAppProtection-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'configurationDeployedUserCount',
                  'configurationDeploymentSummaryPerApp',
                  'displayName',
                  'lastRefreshTime',
                  'version',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure.input(v.object({ 'defaultManagedAppProtection-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        v.object({
          'defaultManagedAppProtection-id': v.string(),
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementIosManagedAppProtections: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'assignments', 'apps', 'deploymentSummary'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(
      v.object({
        'iosManagedAppProtection-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'assignments', 'apps', 'deploymentSummary'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphIosManagedAppProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(v.object({ 'iosManagedAppProtection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(
      v.object({
        'iosManagedAppProtection-id': v.string(),
        body: MicrosoftGraphIosManagedAppProtectionSchema,
      }),
    )
    .output(MicrosoftGraphIosManagedAppProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps: t.procedure
    .input(
      v.object({
        'iosManagedAppProtection-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'mobileAppIdentifier',
                'mobileAppIdentifier desc',
                'version',
                'version desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'mobileAppIdentifier', 'version'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps: t.procedure
    .input(
      v.object({
        'iosManagedAppProtection-id': v.string(),
        body: MicrosoftGraphManagedMobileAppSchema,
      }),
    )
    .output(MicrosoftGraphManagedMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsCount: t.procedure
    .input(
      v.object({
        'iosManagedAppProtection-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'iosManagedAppProtection-id': v.string(),
          'managedMobileApp-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'mobileAppIdentifier', 'version'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({ 'iosManagedAppProtection-id': v.string(), 'managedMobileApp-id': v.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'iosManagedAppProtection-id': v.string(),
          'managedMobileApp-id': v.string(),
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
        v.object({
          'iosManagedAppProtection-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'configurationDeployedUserCount',
                  'configurationDeploymentSummaryPerApp',
                  'displayName',
                  'lastRefreshTime',
                  'version',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure.input(v.object({ 'iosManagedAppProtection-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        v.object({
          'iosManagedAppProtection-id': v.string(),
          body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'version',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(
      v.object({
        'managedAppPolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'version',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(v.object({ 'managedAppPolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(
      v.object({ 'managedAppPolicy-id': v.string(), body: MicrosoftGraphManagedAppPolicySchema }),
    )
    .output(MicrosoftGraphManagedAppPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps: t.procedure
    .input(
      v.object({
        'managedAppPolicy-id': v.string(),
        apps: v.optional(
          v.array(v.union([MicrosoftGraphManagedMobileAppSchema, v.nullable(v.object({}))])),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appliedPolicies', 'intendedPolicies', 'operations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsMicrosoftGraphGetUserIdsWithFlaggedAppRegistration:
    t.procedure
      .input(
        v.partial(
          v.object({
            $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
            $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
            $search: v.string(),
            $filter: v.string(),
            $count: v.boolean(),
          }),
        ),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(v.object({ value: v.array(v.nullable(v.string())) })),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(
      v.object({
        'managedAppRegistration-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appliedPolicies', 'intendedPolicies', 'operations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppRegistrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(v.object({ 'managedAppRegistration-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(
      v.object({
        'managedAppRegistration-id': v.string(),
        body: MicrosoftGraphManagedAppRegistrationSchema,
      }),
    )
    .output(MicrosoftGraphManagedAppRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies: t.procedure
    .input(
      v.object({
        'managedAppRegistration-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'version',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies: t.procedure
    .input(
      v.object({
        'managedAppRegistration-id': v.string(),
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
        v.object({
          'managedAppRegistration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        v.object({
          'managedAppRegistration-id': v.string(),
          'managedAppPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        v.object({ 'managedAppRegistration-id': v.string(), 'managedAppPolicy-id': v.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        v.object({
          'managedAppRegistration-id': v.string(),
          'managedAppPolicy-id': v.string(),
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
        v.object({
          'managedAppRegistration-id': v.string(),
          'managedAppPolicy-id': v.string(),
          apps: v.optional(
            v.array(v.union([MicrosoftGraphManagedMobileAppSchema, v.nullable(v.object({}))])),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies: t.procedure
    .input(
      v.object({
        'managedAppRegistration-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'version',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies:
    t.procedure
      .input(
        v.object({
          'managedAppRegistration-id': v.string(),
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
        v.object({
          'managedAppRegistration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        v.object({
          'managedAppRegistration-id': v.string(),
          'managedAppPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        v.object({ 'managedAppRegistration-id': v.string(), 'managedAppPolicy-id': v.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        v.object({
          'managedAppRegistration-id': v.string(),
          'managedAppPolicy-id': v.string(),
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
        v.object({
          'managedAppRegistration-id': v.string(),
          'managedAppPolicy-id': v.string(),
          apps: v.optional(
            v.array(v.union([MicrosoftGraphManagedMobileAppSchema, v.nullable(v.object({}))])),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations: t.procedure
    .input(
      v.object({
        'managedAppRegistration-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'lastModifiedDateTime', 'state', 'version'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations: t.procedure
    .input(
      v.object({
        'managedAppRegistration-id': v.string(),
        body: MicrosoftGraphManagedAppOperationSchema,
      }),
    )
    .output(MicrosoftGraphManagedAppOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsCount: t.procedure
    .input(
      v.object({
        'managedAppRegistration-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        v.object({
          'managedAppRegistration-id': v.string(),
          'managedAppOperation-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist(['id', 'displayName', 'lastModifiedDateTime', 'state', 'version']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        v.object({ 'managedAppRegistration-id': v.string(), 'managedAppOperation-id': v.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        v.object({
          'managedAppRegistration-id': v.string(),
          'managedAppOperation-id': v.string(),
          body: MicrosoftGraphManagedAppOperationSchema,
        }),
      )
      .output(MicrosoftGraphManagedAppOperationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppStatuses: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'version',
                'version desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'displayName', 'version'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(
      v.object({
        'managedAppStatus-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'version'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedAppStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(v.object({ 'managedAppStatus-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(
      v.object({ 'managedAppStatus-id': v.string(), body: MicrosoftGraphManagedAppStatusSchema }),
    )
    .output(MicrosoftGraphManagedAppStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooks: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignments',
                'deviceStates',
                'installSummary',
                'userStateSummary',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignments',
                'deviceStates',
                'installSummary',
                'userStateSummary',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedEBookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(v.object({ 'managedEBook-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(v.object({ 'managedEBook-id': v.string(), body: MicrosoftGraphManagedEBookSchema }))
    .output(MicrosoftGraphManagedEBookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignments: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'installIntent',
                'installIntent desc',
                'target',
                'target desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'installIntent', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedEBookAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdAssignments: t.procedure
    .input(
      v.object({ 'managedEBook-id': v.string(), body: MicrosoftGraphManagedEBookAssignmentSchema }),
    )
    .output(MicrosoftGraphManagedEBookAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsCount: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        'managedEBookAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'installIntent', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedEBookAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId:
    t.procedure
      .input(v.object({ 'managedEBook-id': v.string(), 'managedEBookAssignment-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId:
    t.procedure
      .input(
        v.object({
          'managedEBook-id': v.string(),
          'managedEBookAssignment-id': v.string(),
          body: MicrosoftGraphManagedEBookAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphManagedEBookAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDeviceInstallStateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates: t.procedure
    .input(
      v.object({ 'managedEBook-id': v.string(), body: MicrosoftGraphDeviceInstallStateSchema }),
    )
    .output(MicrosoftGraphDeviceInstallStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesCount: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        'deviceInstallState-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDeviceInstallStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(v.object({ 'managedEBook-id': v.string(), 'deviceInstallState-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        'deviceInstallState-id': v.string(),
        body: MicrosoftGraphDeviceInstallStateSchema,
      }),
    )
    .output(MicrosoftGraphDeviceInstallStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'failedDeviceCount',
                'failedUserCount',
                'installedDeviceCount',
                'installedUserCount',
                'notInstalledDeviceCount',
                'notInstalledUserCount',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphEBookInstallSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(v.object({ 'managedEBook-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(
      v.object({ 'managedEBook-id': v.string(), body: MicrosoftGraphEBookInstallSummarySchema }),
    )
    .output(MicrosoftGraphEBookInstallSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdMicrosoftGraphAssign: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        managedEBookAssignments: v.optional(
          v.array(v.union([MicrosoftGraphManagedEBookAssignmentSchema, v.nullable(v.object({}))])),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'failedDeviceCount',
                'installedDeviceCount',
                'notInstalledDeviceCount',
                'userName',
                'deviceStates',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'deviceStates'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUserInstallStateSummaryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        body: MicrosoftGraphUserInstallStateSummarySchema,
      }),
    )
    .output(MicrosoftGraphUserInstallStateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryCount: t.procedure
    .input(
      v.object({
        'managedEBook-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(
        v.object({
          'managedEBook-id': v.string(),
          'userInstallStateSummary-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'failedDeviceCount',
                  'installedDeviceCount',
                  'notInstalledDeviceCount',
                  'userName',
                  'deviceStates',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'deviceStates'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUserInstallStateSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(v.object({ 'managedEBook-id': v.string(), 'userInstallStateSummary-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(
        v.object({
          'managedEBook-id': v.string(),
          'userInstallStateSummary-id': v.string(),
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
        v.object({
          'managedEBook-id': v.string(),
          'userInstallStateSummary-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStates:
    t.procedure
      .input(
        v.object({
          'managedEBook-id': v.string(),
          'userInstallStateSummary-id': v.string(),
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
        v.object({
          'managedEBook-id': v.string(),
          'userInstallStateSummary-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        v.object({
          'managedEBook-id': v.string(),
          'userInstallStateSummary-id': v.string(),
          'deviceInstallState-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        v.object({
          'managedEBook-id': v.string(),
          'userInstallStateSummary-id': v.string(),
          'deviceInstallState-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        v.object({
          'managedEBook-id': v.string(),
          'userInstallStateSummary-id': v.string(),
          'deviceInstallState-id': v.string(),
          body: MicrosoftGraphDeviceInstallStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceInstallStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMdmWindowsInformationProtectionPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        v.object({
          'mdmWindowsInformationProtectionPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(v.object({ 'mdmWindowsInformationProtectionPolicy-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        v.object({
          'mdmWindowsInformationProtectionPolicy-id': v.string(),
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
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'displayName', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(
      v.object({
        'mobileAppCategory-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(v.object({ 'mobileAppCategory-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(
      v.object({ 'mobileAppCategory-id': v.string(), body: MicrosoftGraphMobileAppCategorySchema }),
    )
    .output(MicrosoftGraphMobileAppCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignments',
                'deviceStatuses',
                'deviceStatusSummary',
                'userStatuses',
                'userStatusSummary',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(
      v.object({
        'managedDeviceMobileAppConfiguration-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignments',
                'deviceStatuses',
                'deviceStatusSummary',
                'userStatuses',
                'userStatusSummary',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(v.object({ 'managedDeviceMobileAppConfiguration-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(
      v.object({
        'managedDeviceMobileAppConfiguration-id': v.string(),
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
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'target', 'target desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'target'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignments:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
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
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          'managedDeviceMobileAppConfigurationAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'target'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          'managedDeviceMobileAppConfigurationAssignment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          'managedDeviceMobileAppConfigurationAssignment-id': v.string(),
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
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'configurationVersion',
                  'errorCount',
                  'failedCount',
                  'lastUpdateDateTime',
                  'notApplicableCount',
                  'pendingCount',
                  'successCount',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(v.object({ 'managedDeviceMobileAppConfiguration-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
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
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'complianceGracePeriodExpirationDateTime',
                  'deviceDisplayName',
                  'deviceModel',
                  'lastReportedDateTime',
                  'status',
                  'userName',
                  'userPrincipalName',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatuses:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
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
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          'managedDeviceMobileAppConfigurationDeviceStatus-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'complianceGracePeriodExpirationDateTime',
                  'deviceDisplayName',
                  'deviceModel',
                  'lastReportedDateTime',
                  'status',
                  'userName',
                  'userPrincipalName',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          'managedDeviceMobileAppConfigurationDeviceStatus-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          'managedDeviceMobileAppConfigurationDeviceStatus-id': v.string(),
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
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          assignments: v.optional(
            v.array(
              v.union([
                MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
                v.nullable(v.object({})),
              ]),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'configurationVersion',
                  'errorCount',
                  'failedCount',
                  'lastUpdateDateTime',
                  'notApplicableCount',
                  'pendingCount',
                  'successCount',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(v.object({ 'managedDeviceMobileAppConfiguration-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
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
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'devicesCount',
                  'lastReportedDateTime',
                  'status',
                  'userDisplayName',
                  'userPrincipalName',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatuses:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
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
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          'managedDeviceMobileAppConfigurationUserStatus-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'devicesCount',
                  'lastReportedDateTime',
                  'status',
                  'userDisplayName',
                  'userPrincipalName',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          'managedDeviceMobileAppConfigurationUserStatus-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        v.object({
          'managedDeviceMobileAppConfiguration-id': v.string(),
          'managedDeviceMobileAppConfigurationUserStatus-id': v.string(),
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileApps: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'assignments', 'categories'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobApp: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'assignments', 'categories'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphManagedMobileLobAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobAppCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobApp: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'assignments', 'categories'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphMobileLobAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobAppCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'assignments', 'categories'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(v.object({ 'mobileApp-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(v.object({ 'mobileApp-id': v.string(), body: MicrosoftGraphMobileAppSchema }))
    .output(MicrosoftGraphMobileAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignments: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'intent',
                'intent desc',
                'settings',
                'settings desc',
                'target',
                'target desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'intent', 'settings', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppsMobileAppIdAssignments: t.procedure
    .input(v.object({ 'mobileApp-id': v.string(), body: MicrosoftGraphMobileAppAssignmentSchema }))
    .output(MicrosoftGraphMobileAppAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignmentsCount: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        'mobileAppAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'intent', 'settings', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(v.object({ 'mobileApp-id': v.string(), 'mobileAppAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        'mobileAppAssignment-id': v.string(),
        body: MicrosoftGraphMobileAppAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphMobileAppAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategories: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategoriesCount: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategoriesMobileAppCategoryId: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        'mobileAppCategory-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphMobileAppCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphAssign: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        mobileAppAssignments: v.optional(
          v.array(v.union([MicrosoftGraphMobileAppAssignmentSchema, v.nullable(v.object({}))])),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphManagedMobileLobApp: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'assignments', 'categories'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedMobileLobAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphMobileLobApp: t.procedure
    .input(
      v.object({
        'mobileApp-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'assignments', 'categories'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphMobileLobAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'apps', 'assignments', 'deploymentSummary'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'apps', 'assignments', 'deploymentSummary'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(v.object({ 'targetedManagedAppConfiguration-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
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
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'id desc',
                  'mobileAppIdentifier',
                  'mobileAppIdentifier desc',
                  'version',
                  'version desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'mobileAppIdentifier', 'version'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdApps:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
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
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          'managedMobileApp-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'mobileAppIdentifier', 'version'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedMobileAppSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          'managedMobileApp-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          'managedMobileApp-id': v.string(),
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
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'target', 'target desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'target'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignments:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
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
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          'targetedManagedAppPolicyAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'target'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          'targetedManagedAppPolicyAssignment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          'targetedManagedAppPolicyAssignment-id': v.string(),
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
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'configurationDeployedUserCount',
                  'configurationDeploymentSummaryPerApp',
                  'displayName',
                  'lastRefreshTime',
                  'version',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.literal('*')),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(v.object({ 'targetedManagedAppConfiguration-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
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
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          assignments: v.optional(
            v.array(
              v.union([
                MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
                v.nullable(v.object({})),
              ]),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdMicrosoftGraphTargetApps:
    t.procedure
      .input(
        v.object({
          'targetedManagedAppConfiguration-id': v.string(),
          appGroupType: v.optional(
            v.union([MicrosoftGraphTargetedManagedAppGroupTypeSchema, v.nullable(v.object({}))]),
          ),
          apps: v.optional(
            v.array(v.union([MicrosoftGraphManagedMobileAppSchema, v.nullable(v.object({}))])),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementVppTokens: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(
      v.object({
        'vppToken-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphVppTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(v.object({ 'vppToken-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(v.object({ 'vppToken-id': v.string(), body: MicrosoftGraphVppTokenSchema }))
    .output(MicrosoftGraphVppTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementVppTokensVppTokenIdMicrosoftGraphSyncLicenses: t.procedure
    .input(v.object({ 'vppToken-id': v.string() }))
    .output(v.union([MicrosoftGraphVppTokenSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPolicies: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        v.object({
          'windowsInformationProtectionPolicy-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'assignments', 'exemptAppLockerFiles', 'protectedAppLockerFiles']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionPolicySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(v.object({ 'windowsInformationProtectionPolicy-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        v.object({
          'windowsInformationProtectionPolicy-id': v.string(),
          body: MicrosoftGraphWindowsInformationProtectionPolicySchema,
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionPolicySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
