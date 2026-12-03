import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceAppManagementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagement: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceAppManagementSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceAppManagementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'apps', 'deploymentSummary'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphAndroidManagedAppProtectionCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementAndroidManagedAppProtections: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAndroidManagedAppProtectionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAndroidManagedAppProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'androidManagedAppProtection-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'apps', 'deploymentSummary'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAndroidManagedAppProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'androidManagedAppProtection-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'androidManagedAppProtection-id': Schema.String,
          body: MicrosoftGraphAndroidManagedAppProtectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAndroidManagedAppProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'androidManagedAppProtection-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'mobileAppIdentifier',
                'mobileAppIdentifier desc',
                'version',
                'version desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'mobileAppIdentifier', 'version'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'androidManagedAppProtection-id': Schema.String,
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'androidManagedAppProtection-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'androidManagedAppProtection-id': Schema.String,
            'managedMobileApp-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'mobileAppIdentifier', 'version'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'androidManagedAppProtection-id': Schema.String,
            'managedMobileApp-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'androidManagedAppProtection-id': Schema.String,
            'managedMobileApp-id': Schema.String,
            body: MicrosoftGraphManagedMobileAppSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'androidManagedAppProtection-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'configurationDeployedUserCount',
                  'configurationDeploymentSummaryPerApp',
                  'displayName',
                  'lastRefreshTime',
                  'version',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'androidManagedAppProtection-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementAndroidManagedAppProtectionsAndroidManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'androidManagedAppProtection-id': Schema.String,
            body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'apps', 'deploymentSummary'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphDefaultManagedAppProtectionCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementDefaultManagedAppProtections: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDefaultManagedAppProtectionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDefaultManagedAppProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'defaultManagedAppProtection-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'apps', 'deploymentSummary'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDefaultManagedAppProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'defaultManagedAppProtection-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'defaultManagedAppProtection-id': Schema.String,
          body: MicrosoftGraphDefaultManagedAppProtectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDefaultManagedAppProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'defaultManagedAppProtection-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'mobileAppIdentifier',
                'mobileAppIdentifier desc',
                'version',
                'version desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'mobileAppIdentifier', 'version'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'defaultManagedAppProtection-id': Schema.String,
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'defaultManagedAppProtection-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'defaultManagedAppProtection-id': Schema.String,
            'managedMobileApp-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'mobileAppIdentifier', 'version'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'defaultManagedAppProtection-id': Schema.String,
            'managedMobileApp-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'defaultManagedAppProtection-id': Schema.String,
            'managedMobileApp-id': Schema.String,
            body: MicrosoftGraphManagedMobileAppSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'defaultManagedAppProtection-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'configurationDeployedUserCount',
                  'configurationDeploymentSummaryPerApp',
                  'displayName',
                  'lastRefreshTime',
                  'version',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'defaultManagedAppProtection-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementDefaultManagedAppProtectionsDefaultManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'defaultManagedAppProtection-id': Schema.String,
            body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementIosManagedAppProtections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'apps', 'deploymentSummary'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphIosManagedAppProtectionCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementIosManagedAppProtections: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphIosManagedAppProtectionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIosManagedAppProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'iosManagedAppProtection-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'apps', 'deploymentSummary'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIosManagedAppProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'iosManagedAppProtection-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'iosManagedAppProtection-id': Schema.String,
          body: MicrosoftGraphIosManagedAppProtectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIosManagedAppProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'iosManagedAppProtection-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'mobileAppIdentifier',
                'mobileAppIdentifier desc',
                'version',
                'version desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'mobileAppIdentifier', 'version'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'iosManagedAppProtection-id': Schema.String,
          body: MicrosoftGraphManagedMobileAppSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'iosManagedAppProtection-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'iosManagedAppProtection-id': Schema.String,
            'managedMobileApp-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'mobileAppIdentifier', 'version'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'iosManagedAppProtection-id': Schema.String,
            'managedMobileApp-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'iosManagedAppProtection-id': Schema.String,
            'managedMobileApp-id': Schema.String,
            body: MicrosoftGraphManagedMobileAppSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'iosManagedAppProtection-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'configurationDeployedUserCount',
                  'configurationDeploymentSummaryPerApp',
                  'displayName',
                  'lastRefreshTime',
                  'version',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ 'iosManagedAppProtection-id': Schema.String })),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementIosManagedAppProtectionsIosManagedAppProtectionIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'iosManagedAppProtection-id': Schema.String,
            body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'version',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppPoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppPolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'version',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedAppPolicy-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppPoliciesManagedAppPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppPolicy-id': Schema.String,
          body: MicrosoftGraphManagedAppPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppPolicy-id': Schema.String,
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphManagedMobileAppSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appliedPolicies', 'intendedPolicies', 'operations']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppRegistrationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppRegistrationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppRegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsMicrosoftGraphGetUserIdsWithFlaggedAppRegistration:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppRegistration-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'appliedPolicies', 'intendedPolicies', 'operations']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppRegistrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedAppRegistration-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppRegistration-id': Schema.String,
          body: MicrosoftGraphManagedAppRegistrationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppRegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppRegistration-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'version',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppRegistration-id': Schema.String,
          body: MicrosoftGraphManagedAppPolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppPolicy-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppPolicy-id': Schema.String,
            body: MicrosoftGraphManagedAppPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdAppliedPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppPolicy-id': Schema.String,
            apps: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphManagedMobileAppSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppRegistration-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'version',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPolicies:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            body: MicrosoftGraphManagedAppPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'version',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppPolicy-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppPolicy-id': Schema.String,
            body: MicrosoftGraphManagedAppPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdIntendedPoliciesManagedAppPolicyIdMicrosoftGraphTargetApps:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppPolicy-id': Schema.String,
            apps: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphManagedMobileAppSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppRegistration-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'displayName', 'lastModifiedDateTime', 'state', 'version']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppOperationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppRegistration-id': Schema.String,
          body: MicrosoftGraphManagedAppOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppRegistration-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppOperation-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'displayName', 'lastModifiedDateTime', 'state', 'version']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppOperationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppOperation-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedAppRegistrationsManagedAppRegistrationIdOperationsManagedAppOperationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedAppRegistration-id': Schema.String,
            'managedAppOperation-id': Schema.String,
            body: MicrosoftGraphManagedAppOperationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppOperationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedAppStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'version',
                'version desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'version'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppStatusCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedAppStatuses: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppStatusSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppStatusesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppStatus-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'version'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedAppStatus-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedAppStatusesManagedAppStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedAppStatus-id': Schema.String,
          body: MicrosoftGraphManagedAppStatusSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'deviceStates',
                'installSummary',
                'userStateSummary',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedEBookCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooks: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphManagedEBookSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedEBookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'deviceStates',
                'installSummary',
                'userStateSummary',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedEBookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedEBook-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'managedEBook-id': Schema.String, body: MicrosoftGraphManagedEBookSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedEBookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'installIntent',
                'installIntent desc',
                'target',
                'target desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'installIntent', 'target'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedEBookAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          body: MicrosoftGraphManagedEBookAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedEBookAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          'managedEBookAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'installIntent', 'target'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedEBookAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'managedEBookAssignment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdAssignmentsManagedEBookAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'managedEBookAssignment-id': Schema.String,
            body: MicrosoftGraphManagedEBookAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedEBookAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceInstallStateCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdDeviceStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          body: MicrosoftGraphDeviceInstallStateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceInstallStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          'deviceInstallState-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceInstallStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'managedEBook-id': Schema.String, 'deviceInstallState-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdDeviceStatesDeviceInstallStateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          'deviceInstallState-id': Schema.String,
          body: MicrosoftGraphDeviceInstallStateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceInstallStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'failedDeviceCount',
                'failedUserCount',
                'installedDeviceCount',
                'installedUserCount',
                'notInstalledDeviceCount',
                'notInstalledUserCount',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEBookInstallSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedEBook-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdInstallSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          body: MicrosoftGraphEBookInstallSummarySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphEBookInstallSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdMicrosoftGraphAssign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          managedEBookAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphManagedEBookAssignmentSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'failedDeviceCount',
                'installedDeviceCount',
                'notInstalledDeviceCount',
                'userName',
                'deviceStates',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'deviceStates'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphUserInstallStateSummaryCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          body: MicrosoftGraphUserInstallStateSummarySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserInstallStateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedEBook-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'userInstallStateSummary-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'failedDeviceCount',
                  'installedDeviceCount',
                  'notInstalledDeviceCount',
                  'userName',
                  'deviceStates',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'deviceStates'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserInstallStateSummarySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'userInstallStateSummary-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'userInstallStateSummary-id': Schema.String,
            body: MicrosoftGraphUserInstallStateSummarySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphUserInstallStateSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'userInstallStateSummary-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceInstallStateCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'userInstallStateSummary-id': Schema.String,
            body: MicrosoftGraphDeviceInstallStateSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceInstallStateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'userInstallStateSummary-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'userInstallStateSummary-id': Schema.String,
            'deviceInstallState-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceInstallStateSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'userInstallStateSummary-id': Schema.String,
            'deviceInstallState-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementManagedEBooksManagedEBookIdUserStateSummaryUserInstallStateSummaryIdDeviceStatesDeviceInstallStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedEBook-id': Schema.String,
            'userInstallStateSummary-id': Schema.String,
            'deviceInstallState-id': Schema.String,
            body: MicrosoftGraphDeviceInstallStateSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceInstallStateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMdmWindowsInformationProtectionPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'exemptAppLockerFiles',
                'protectedAppLockerFiles',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphMdmWindowsInformationProtectionPolicyCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMdmWindowsInformationProtectionPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMdmWindowsInformationProtectionPoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'mdmWindowsInformationProtectionPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'assignments',
                  'exemptAppLockerFiles',
                  'protectedAppLockerFiles',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'mdmWindowsInformationProtectionPolicy-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMdmWindowsInformationProtectionPoliciesMdmWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'mdmWindowsInformationProtectionPolicy-id': Schema.String,
            body: MicrosoftGraphMdmWindowsInformationProtectionPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphMdmWindowsInformationProtectionPolicySchema))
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'lastModifiedDateTime'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppCategoryCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppCategories: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppCategorySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppCategoriesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileAppCategory-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'lastModifiedDateTime'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'mobileAppCategory-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppCategoriesMobileAppCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileAppCategory-id': Schema.String,
          body: MicrosoftGraphMobileAppCategorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'deviceStatuses',
                'deviceStatusSummary',
                'userStatuses',
                'userStatusSummary',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphManagedDeviceMobileAppConfigurationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDeviceMobileAppConfiguration-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'deviceStatuses',
                'deviceStatusSummary',
                'userStatuses',
                'userStatusSummary',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'managedDeviceMobileAppConfiguration-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDeviceMobileAppConfiguration-id': Schema.String,
          body: MicrosoftGraphManagedDeviceMobileAppConfigurationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceMobileAppConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'id desc', 'target', 'target desc'])).check(
                Schema.isUnique(),
              ),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            body: MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            'managedDeviceMobileAppConfigurationAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            'managedDeviceMobileAppConfigurationAssignment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdAssignmentsManagedDeviceMobileAppConfigurationAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            'managedDeviceMobileAppConfigurationAssignment-id': Schema.String,
            body: MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'configurationVersion',
                  'errorCount',
                  'failedCount',
                  'lastUpdateDateTime',
                  'notApplicableCount',
                  'pendingCount',
                  'successCount',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'managedDeviceMobileAppConfiguration-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            body: MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceSummarySchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatuses:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'complianceGracePeriodExpirationDateTime',
                  'deviceDisplayName',
                  'deviceModel',
                  'lastReportedDateTime',
                  'status',
                  'userName',
                  'userPrincipalName',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatuses:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            body: MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            'managedDeviceMobileAppConfigurationDeviceStatus-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'complianceGracePeriodExpirationDateTime',
                  'deviceDisplayName',
                  'deviceModel',
                  'lastReportedDateTime',
                  'status',
                  'userName',
                  'userPrincipalName',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            'managedDeviceMobileAppConfigurationDeviceStatus-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdDeviceStatusesManagedDeviceMobileAppConfigurationDeviceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            'managedDeviceMobileAppConfigurationDeviceStatus-id': Schema.String,
            body: MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationDeviceStatusSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdMicrosoftGraphAssign:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            assignments: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphManagedDeviceMobileAppConfigurationAssignmentSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'configurationVersion',
                  'errorCount',
                  'failedCount',
                  'lastUpdateDateTime',
                  'notApplicableCount',
                  'pendingCount',
                  'successCount',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'managedDeviceMobileAppConfiguration-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationUserSummarySchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatuses:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'devicesCount',
                  'lastReportedDateTime',
                  'status',
                  'userDisplayName',
                  'userPrincipalName',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatuses:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            'managedDeviceMobileAppConfigurationUserStatus-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'devicesCount',
                  'lastReportedDateTime',
                  'status',
                  'userDisplayName',
                  'userPrincipalName',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            'managedDeviceMobileAppConfigurationUserStatus-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementMobileAppConfigurationsManagedDeviceMobileAppConfigurationIdUserStatusesManagedDeviceMobileAppConfigurationUserStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDeviceMobileAppConfiguration-id': Schema.String,
            'managedDeviceMobileAppConfigurationUserStatus-id': Schema.String,
            body: MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphManagedDeviceMobileAppConfigurationUserStatusSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementMobileApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'categories'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileApps: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'categories'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileLobAppCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphManagedMobileLobAppCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'categories'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileLobAppCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMicrosoftGraphMobileLobAppCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'categories'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'mobileApp-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppsMobileAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'mobileApp-id': Schema.String, body: MicrosoftGraphMobileAppSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'intent',
                'intent desc',
                'settings',
                'settings desc',
                'target',
                'target desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'intent', 'settings', 'target'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppsMobileAppIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          body: MicrosoftGraphMobileAppAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          'mobileAppAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'intent', 'settings', 'target'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'mobileApp-id': Schema.String, 'mobileAppAssignment-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementMobileAppsMobileAppIdAssignmentsMobileAppAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          'mobileAppAssignment-id': Schema.String,
          body: MicrosoftGraphMobileAppAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'lastModifiedDateTime'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppCategoryCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategoriesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdCategoriesMobileAppCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          'mobileAppCategory-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'displayName', 'lastModifiedDateTime'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileAppCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphAssign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          mobileAppAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphMobileAppAssignmentSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphManagedMobileLobApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'categories'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileLobAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementMobileAppsMobileAppIdMicrosoftGraphMobileLobApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileApp-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments', 'categories'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileLobAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'apps', 'assignments', 'deploymentSummary'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphTargetedManagedAppConfigurationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementTargetedManagedAppConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTargetedManagedAppConfigurationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTargetedManagedAppConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['*', 'apps', 'assignments', 'deploymentSummary']),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTargetedManagedAppConfigurationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'targetedManagedAppConfiguration-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            body: MicrosoftGraphTargetedManagedAppConfigurationSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTargetedManagedAppConfigurationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdApps:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'id desc',
                  'mobileAppIdentifier',
                  'mobileAppIdentifier desc',
                  'version',
                  'version desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'mobileAppIdentifier', 'version'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdApps:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            body: MicrosoftGraphManagedMobileAppSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            'managedMobileApp-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'mobileAppIdentifier', 'version'])).check(
                Schema.isUnique(),
              ),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            'managedMobileApp-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAppsManagedMobileAppId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            'managedMobileApp-id': Schema.String,
            body: MicrosoftGraphManagedMobileAppSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedMobileAppSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            $top: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $skip: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ),
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
            $count: Schema.optionalKey(Schema.Boolean),
            $orderby: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'id desc', 'target', 'target desc'])).check(
                Schema.isUnique(),
              ),
            ),
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphTargetedManagedAppPolicyAssignmentCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            body: MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            'targetedManagedAppPolicyAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            'targetedManagedAppPolicyAssignment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdAssignmentsTargetedManagedAppPolicyAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            'targetedManagedAppPolicyAssignment-id': Schema.String,
            body: MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'configurationDeployedUserCount',
                  'configurationDeploymentSummaryPerApp',
                  'displayName',
                  'lastRefreshTime',
                  'version',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'targetedManagedAppConfiguration-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdDeploymentSummary:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            body: MicrosoftGraphManagedAppPolicyDeploymentSummarySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedAppPolicyDeploymentSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdMicrosoftGraphAssign:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            assignments: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphTargetedManagedAppPolicyAssignmentSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceAppManagementTargetedManagedAppConfigurationsTargetedManagedAppConfigurationIdMicrosoftGraphTargetApps:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'targetedManagedAppConfiguration-id': Schema.String,
            appGroupType: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphTargetedManagedAppGroupTypeSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
            apps: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphManagedMobileAppSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceAppManagementVppTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphVppTokenCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementVppTokens: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphVppTokenSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphVppTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementVppTokensCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vppToken-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphVppTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'vppToken-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceAppManagementVppTokensVppTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'vppToken-id': Schema.String, body: MicrosoftGraphVppTokenSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphVppTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementVppTokensVppTokenIdMicrosoftGraphSyncLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'vppToken-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([MicrosoftGraphVppTokenSchema, Schema.NullOr(Schema.Struct({}))]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'exemptAppLockerFiles',
                'protectedAppLockerFiles',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphWindowsInformationProtectionPolicyCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceAppManagementWindowsInformationProtectionPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphWindowsInformationProtectionPolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWindowsInformationProtectionPolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPoliciesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'windowsInformationProtectionPolicy-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  '*',
                  'assignments',
                  'exemptAppLockerFiles',
                  'protectedAppLockerFiles',
                ]),
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWindowsInformationProtectionPolicySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'windowsInformationProtectionPolicy-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceAppManagementWindowsInformationProtectionPoliciesWindowsInformationProtectionPolicyId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'windowsInformationProtectionPolicy-id': Schema.String,
            body: MicrosoftGraphWindowsInformationProtectionPolicySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphWindowsInformationProtectionPolicySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
