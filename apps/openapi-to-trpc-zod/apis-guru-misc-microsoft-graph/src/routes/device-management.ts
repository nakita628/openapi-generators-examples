import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphApplePushNotificationCertificateSchema,
  MicrosoftGraphAuditEventCollectionResponseSchema,
  MicrosoftGraphAuditEventSchema,
  MicrosoftGraphComplianceManagementPartnerCollectionResponseSchema,
  MicrosoftGraphComplianceManagementPartnerSchema,
  MicrosoftGraphDetectedAppCollectionResponseSchema,
  MicrosoftGraphDetectedAppSchema,
  MicrosoftGraphDeviceAndAppManagementRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema,
  MicrosoftGraphDeviceCategoryCollectionResponseSchema,
  MicrosoftGraphDeviceCategorySchema,
  MicrosoftGraphDeviceComplianceActionItemCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceActionItemSchema,
  MicrosoftGraphDeviceComplianceDeviceOverviewSchema,
  MicrosoftGraphDeviceComplianceDeviceStatusCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceDeviceStatusSchema,
  MicrosoftGraphDeviceCompliancePolicyAssignmentCollectionResponseSchema,
  MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
  MicrosoftGraphDeviceCompliancePolicyCollectionResponseSchema,
  MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema,
  MicrosoftGraphDeviceCompliancePolicySchema,
  MicrosoftGraphDeviceCompliancePolicySettingStateSummaryCollectionResponseSchema,
  MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema,
  MicrosoftGraphDeviceCompliancePolicyStateCollectionResponseSchema,
  MicrosoftGraphDeviceCompliancePolicyStateSchema,
  MicrosoftGraphDeviceComplianceScheduledActionForRuleCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
  MicrosoftGraphDeviceComplianceSettingStateCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceSettingStateSchema,
  MicrosoftGraphDeviceComplianceUserOverviewSchema,
  MicrosoftGraphDeviceComplianceUserStatusCollectionResponseSchema,
  MicrosoftGraphDeviceComplianceUserStatusSchema,
  MicrosoftGraphDeviceConfigurationAssignmentCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationAssignmentSchema,
  MicrosoftGraphDeviceConfigurationCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationDeviceOverviewSchema,
  MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema,
  MicrosoftGraphDeviceConfigurationDeviceStatusCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
  MicrosoftGraphDeviceConfigurationSchema,
  MicrosoftGraphDeviceConfigurationStateCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationStateSchema,
  MicrosoftGraphDeviceConfigurationUserOverviewSchema,
  MicrosoftGraphDeviceConfigurationUserStatusCollectionResponseSchema,
  MicrosoftGraphDeviceConfigurationUserStatusSchema,
  MicrosoftGraphDeviceEnrollmentConfigurationCollectionResponseSchema,
  MicrosoftGraphDeviceEnrollmentConfigurationSchema,
  MicrosoftGraphDeviceManagementExchangeConnectorCollectionResponseSchema,
  MicrosoftGraphDeviceManagementExchangeConnectorSchema,
  MicrosoftGraphDeviceManagementExchangeConnectorSyncTypeSchema,
  MicrosoftGraphDeviceManagementExportJobCollectionResponseSchema,
  MicrosoftGraphDeviceManagementExportJobSchema,
  MicrosoftGraphDeviceManagementPartnerCollectionResponseSchema,
  MicrosoftGraphDeviceManagementPartnerSchema,
  MicrosoftGraphDeviceManagementReportsSchema,
  MicrosoftGraphDeviceManagementSchema,
  MicrosoftGraphDeviceManagementTroubleshootingEventCollectionResponseSchema,
  MicrosoftGraphDeviceManagementTroubleshootingEventSchema,
  MicrosoftGraphEnrollmentConfigurationAssignmentCollectionResponseSchema,
  MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
  MicrosoftGraphImportedWindowsAutopilotDeviceIdentityCollectionResponseSchema,
  MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
  MicrosoftGraphIosUpdateDeviceStatusCollectionResponseSchema,
  MicrosoftGraphIosUpdateDeviceStatusSchema,
  MicrosoftGraphLocalizedNotificationMessageCollectionResponseSchema,
  MicrosoftGraphLocalizedNotificationMessageSchema,
  MicrosoftGraphManagedDeviceCollectionResponseSchema,
  MicrosoftGraphManagedDeviceOverviewSchema,
  MicrosoftGraphManagedDeviceSchema,
  MicrosoftGraphMobileThreatDefenseConnectorCollectionResponseSchema,
  MicrosoftGraphMobileThreatDefenseConnectorSchema,
  MicrosoftGraphNotificationMessageTemplateCollectionResponseSchema,
  MicrosoftGraphNotificationMessageTemplateSchema,
  MicrosoftGraphOnPremisesConditionalAccessSettingsSchema,
  MicrosoftGraphRemoteAssistancePartnerCollectionResponseSchema,
  MicrosoftGraphRemoteAssistancePartnerSchema,
  MicrosoftGraphResourceOperationCollectionResponseSchema,
  MicrosoftGraphResourceOperationSchema,
  MicrosoftGraphRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphRoleAssignmentSchema,
  MicrosoftGraphRoleDefinitionCollectionResponseSchema,
  MicrosoftGraphRoleDefinitionSchema,
  MicrosoftGraphRolePermissionSchema,
  MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema,
  MicrosoftGraphSettingStateDeviceSummarySchema,
  MicrosoftGraphSoftwareUpdateStatusSummarySchema,
  MicrosoftGraphTelecomExpenseManagementPartnerCollectionResponseSchema,
  MicrosoftGraphTelecomExpenseManagementPartnerSchema,
  MicrosoftGraphTermsAndConditionsAcceptanceStatusCollectionResponseSchema,
  MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema,
  MicrosoftGraphTermsAndConditionsAssignmentCollectionResponseSchema,
  MicrosoftGraphTermsAndConditionsAssignmentSchema,
  MicrosoftGraphTermsAndConditionsCollectionResponseSchema,
  MicrosoftGraphTermsAndConditionsSchema,
  MicrosoftGraphUpdateWindowsDeviceAccountActionParameterSchema,
  MicrosoftGraphUserCollectionResponseSchema,
  MicrosoftGraphWindowsAutopilotDeviceIdentityCollectionResponseSchema,
  MicrosoftGraphWindowsAutopilotDeviceIdentitySchema,
  MicrosoftGraphWindowsInformationProtectionAppLearningSummaryCollectionResponseSchema,
  MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema,
  MicrosoftGraphWindowsInformationProtectionNetworkLearningSummaryCollectionResponseSchema,
  MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
} from '../components'

const t = initTRPC.create()

export const deviceManagementRouter = t.router({
  getDeviceManagement: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'intuneAccountId',
              'settings',
              'intuneBrand',
              'subscriptionState',
              'termsAndConditions',
              'auditEvents',
              'deviceCompliancePolicies',
              'deviceCompliancePolicyDeviceStateSummary',
              'deviceCompliancePolicySettingStateSummaries',
              'deviceConfigurationDeviceStateSummaries',
              'deviceConfigurations',
              'iosUpdateStatuses',
              'softwareUpdateStatusSummary',
              'complianceManagementPartners',
              'conditionalAccessSettings',
              'deviceCategories',
              'deviceEnrollmentConfigurations',
              'deviceManagementPartners',
              'exchangeConnectors',
              'mobileThreatDefenseConnectors',
              'applePushNotificationCertificate',
              'detectedApps',
              'managedDeviceOverview',
              'managedDevices',
              'importedWindowsAutopilotDeviceIdentities',
              'windowsAutopilotDeviceIdentities',
              'notificationMessageTemplates',
              'resourceOperations',
              'roleAssignments',
              'roleDefinitions',
              'remoteAssistancePartners',
              'reports',
              'telecomExpenseManagementPartners',
              'troubleshootingEvents',
              'windowsInformationProtectionAppLearningSummaries',
              'windowsInformationProtectionNetworkLearningSummaries',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'termsAndConditions',
              'auditEvents',
              'deviceCompliancePolicies',
              'deviceCompliancePolicyDeviceStateSummary',
              'deviceCompliancePolicySettingStateSummaries',
              'deviceConfigurationDeviceStateSummaries',
              'deviceConfigurations',
              'iosUpdateStatuses',
              'softwareUpdateStatusSummary',
              'complianceManagementPartners',
              'conditionalAccessSettings',
              'deviceCategories',
              'deviceEnrollmentConfigurations',
              'deviceManagementPartners',
              'exchangeConnectors',
              'mobileThreatDefenseConnectors',
              'applePushNotificationCertificate',
              'detectedApps',
              'managedDeviceOverview',
              'managedDevices',
              'importedWindowsAutopilotDeviceIdentities',
              'windowsAutopilotDeviceIdentities',
              'notificationMessageTemplates',
              'resourceOperations',
              'roleAssignments',
              'roleDefinitions',
              'remoteAssistancePartners',
              'reports',
              'telecomExpenseManagementPartners',
              'troubleshootingEvents',
              'windowsInformationProtectionAppLearningSummaries',
              'windowsInformationProtectionNetworkLearningSummaries',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagement: t.procedure
    .input(MicrosoftGraphDeviceManagementSchema)
    .output(MicrosoftGraphDeviceManagementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementApplePushNotificationCertificate: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'appleIdentifier',
              'certificate',
              'certificateSerialNumber',
              'certificateUploadFailureReason',
              'certificateUploadStatus',
              'expirationDateTime',
              'lastModifiedDateTime',
              'topicIdentifier',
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
    .output(MicrosoftGraphApplePushNotificationCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementApplePushNotificationCertificate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementApplePushNotificationCertificate: t.procedure
    .input(MicrosoftGraphApplePushNotificationCertificateSchema)
    .output(MicrosoftGraphApplePushNotificationCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementApplePushNotificationCertificateMicrosoftGraphDownloadApplePushNotificationCertificateSigningRequest:
    t.procedure.output(z.object({ value: z.string().nullable().exactOptional() })).query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEvents: t.procedure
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
              'activity',
              'activity desc',
              'activityDateTime',
              'activityDateTime desc',
              'activityOperationType',
              'activityOperationType desc',
              'activityResult',
              'activityResult desc',
              'activityType',
              'activityType desc',
              'actor',
              'actor desc',
              'category',
              'category desc',
              'componentName',
              'componentName desc',
              'correlationId',
              'correlationId desc',
              'displayName',
              'displayName desc',
              'resources',
              'resources desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'activity',
              'activityDateTime',
              'activityOperationType',
              'activityResult',
              'activityType',
              'actor',
              'category',
              'componentName',
              'correlationId',
              'displayName',
              'resources',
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
    .output(MicrosoftGraphAuditEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementAuditEvents: t.procedure
    .input(MicrosoftGraphAuditEventSchema)
    .output(MicrosoftGraphAuditEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEventsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEventsMicrosoftGraphGetAuditActivityTypesCategoryCategory: t.procedure
    .input(
      z.object({
        category: z.string().nullable(),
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
  getDeviceManagementAuditEventsMicrosoftGraphGetAuditCategories: t.procedure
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
  getDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(
      z.object({
        'auditEvent-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'activity',
              'activityDateTime',
              'activityOperationType',
              'activityResult',
              'activityType',
              'actor',
              'category',
              'componentName',
              'correlationId',
              'displayName',
              'resources',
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
    .output(MicrosoftGraphAuditEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(z.object({ 'auditEvent-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(z.object({ 'auditEvent-id': z.string(), body: MicrosoftGraphAuditEventSchema }))
    .output(MicrosoftGraphAuditEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartners: t.procedure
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
              'androidEnrollmentAssignments',
              'androidEnrollmentAssignments desc',
              'androidOnboarded',
              'androidOnboarded desc',
              'displayName',
              'displayName desc',
              'iosEnrollmentAssignments',
              'iosEnrollmentAssignments desc',
              'iosOnboarded',
              'iosOnboarded desc',
              'lastHeartbeatDateTime',
              'lastHeartbeatDateTime desc',
              'macOsEnrollmentAssignments',
              'macOsEnrollmentAssignments desc',
              'macOsOnboarded',
              'macOsOnboarded desc',
              'partnerState',
              'partnerState desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'androidEnrollmentAssignments',
              'androidOnboarded',
              'displayName',
              'iosEnrollmentAssignments',
              'iosOnboarded',
              'lastHeartbeatDateTime',
              'macOsEnrollmentAssignments',
              'macOsOnboarded',
              'partnerState',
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
    .output(MicrosoftGraphComplianceManagementPartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementComplianceManagementPartners: t.procedure
    .input(MicrosoftGraphComplianceManagementPartnerSchema)
    .output(MicrosoftGraphComplianceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartnersCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(
      z.object({
        'complianceManagementPartner-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'androidEnrollmentAssignments',
              'androidOnboarded',
              'displayName',
              'iosEnrollmentAssignments',
              'iosOnboarded',
              'lastHeartbeatDateTime',
              'macOsEnrollmentAssignments',
              'macOsOnboarded',
              'partnerState',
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
    .output(MicrosoftGraphComplianceManagementPartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(z.object({ 'complianceManagementPartner-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(
      z.object({
        'complianceManagementPartner-id': z.string(),
        body: MicrosoftGraphComplianceManagementPartnerSchema,
      }),
    )
    .output(MicrosoftGraphComplianceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementConditionalAccessSettings: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum(['id', 'enabled', 'excludedGroups', 'includedGroups', 'overrideDefaultRule']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementConditionalAccessSettings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementConditionalAccessSettings: t.procedure
    .input(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema)
    .output(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedApps: t.procedure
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
              'deviceCount',
              'deviceCount desc',
              'displayName',
              'displayName desc',
              'platform',
              'platform desc',
              'publisher',
              'publisher desc',
              'sizeInByte',
              'sizeInByte desc',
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
              'deviceCount',
              'displayName',
              'platform',
              'publisher',
              'sizeInByte',
              'version',
              'managedDevices',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'managedDevices']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDetectedAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDetectedApps: t.procedure
    .input(MicrosoftGraphDetectedAppSchema)
    .output(MicrosoftGraphDetectedAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(
      z.object({
        'detectedApp-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deviceCount',
              'displayName',
              'platform',
              'publisher',
              'sizeInByte',
              'version',
              'managedDevices',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'managedDevices']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDetectedAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(z.object({ 'detectedApp-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(z.object({ 'detectedApp-id': z.string(), body: MicrosoftGraphDetectedAppSchema }))
    .output(MicrosoftGraphDetectedAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevices: t.procedure
    .input(
      z.object({
        'detectedApp-id': z.string(),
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
              'activationLockBypassCode',
              'activationLockBypassCode desc',
              'androidSecurityPatchLevel',
              'androidSecurityPatchLevel desc',
              'azureADDeviceId',
              'azureADDeviceId desc',
              'azureADRegistered',
              'azureADRegistered desc',
              'complianceGracePeriodExpirationDateTime',
              'complianceGracePeriodExpirationDateTime desc',
              'complianceState',
              'complianceState desc',
              'configurationManagerClientEnabledFeatures',
              'configurationManagerClientEnabledFeatures desc',
              'deviceActionResults',
              'deviceActionResults desc',
              'deviceCategoryDisplayName',
              'deviceCategoryDisplayName desc',
              'deviceEnrollmentType',
              'deviceEnrollmentType desc',
              'deviceHealthAttestationState',
              'deviceHealthAttestationState desc',
              'deviceName',
              'deviceName desc',
              'deviceRegistrationState',
              'deviceRegistrationState desc',
              'easActivated',
              'easActivated desc',
              'easActivationDateTime',
              'easActivationDateTime desc',
              'easDeviceId',
              'easDeviceId desc',
              'emailAddress',
              'emailAddress desc',
              'enrolledDateTime',
              'enrolledDateTime desc',
              'ethernetMacAddress',
              'ethernetMacAddress desc',
              'exchangeAccessState',
              'exchangeAccessState desc',
              'exchangeAccessStateReason',
              'exchangeAccessStateReason desc',
              'exchangeLastSuccessfulSyncDateTime',
              'exchangeLastSuccessfulSyncDateTime desc',
              'freeStorageSpaceInBytes',
              'freeStorageSpaceInBytes desc',
              'iccid',
              'iccid desc',
              'imei',
              'imei desc',
              'isEncrypted',
              'isEncrypted desc',
              'isSupervised',
              'isSupervised desc',
              'jailBroken',
              'jailBroken desc',
              'lastSyncDateTime',
              'lastSyncDateTime desc',
              'managedDeviceName',
              'managedDeviceName desc',
              'managedDeviceOwnerType',
              'managedDeviceOwnerType desc',
              'managementAgent',
              'managementAgent desc',
              'managementCertificateExpirationDate',
              'managementCertificateExpirationDate desc',
              'manufacturer',
              'manufacturer desc',
              'meid',
              'meid desc',
              'model',
              'model desc',
              'notes',
              'notes desc',
              'operatingSystem',
              'operatingSystem desc',
              'osVersion',
              'osVersion desc',
              'partnerReportedThreatState',
              'partnerReportedThreatState desc',
              'phoneNumber',
              'phoneNumber desc',
              'physicalMemoryInBytes',
              'physicalMemoryInBytes desc',
              'remoteAssistanceSessionErrorDetails',
              'remoteAssistanceSessionErrorDetails desc',
              'remoteAssistanceSessionUrl',
              'remoteAssistanceSessionUrl desc',
              'requireUserEnrollmentApproval',
              'requireUserEnrollmentApproval desc',
              'serialNumber',
              'serialNumber desc',
              'subscriberCarrier',
              'subscriberCarrier desc',
              'totalStorageSpaceInBytes',
              'totalStorageSpaceInBytes desc',
              'udid',
              'udid desc',
              'userDisplayName',
              'userDisplayName desc',
              'userId',
              'userId desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'wiFiMacAddress',
              'wiFiMacAddress desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'activationLockBypassCode',
              'androidSecurityPatchLevel',
              'azureADDeviceId',
              'azureADRegistered',
              'complianceGracePeriodExpirationDateTime',
              'complianceState',
              'configurationManagerClientEnabledFeatures',
              'deviceActionResults',
              'deviceCategoryDisplayName',
              'deviceEnrollmentType',
              'deviceHealthAttestationState',
              'deviceName',
              'deviceRegistrationState',
              'easActivated',
              'easActivationDateTime',
              'easDeviceId',
              'emailAddress',
              'enrolledDateTime',
              'ethernetMacAddress',
              'exchangeAccessState',
              'exchangeAccessStateReason',
              'exchangeLastSuccessfulSyncDateTime',
              'freeStorageSpaceInBytes',
              'iccid',
              'imei',
              'isEncrypted',
              'isSupervised',
              'jailBroken',
              'lastSyncDateTime',
              'managedDeviceName',
              'managedDeviceOwnerType',
              'managementAgent',
              'managementCertificateExpirationDate',
              'manufacturer',
              'meid',
              'model',
              'notes',
              'operatingSystem',
              'osVersion',
              'partnerReportedThreatState',
              'phoneNumber',
              'physicalMemoryInBytes',
              'remoteAssistanceSessionErrorDetails',
              'remoteAssistanceSessionUrl',
              'requireUserEnrollmentApproval',
              'serialNumber',
              'subscriberCarrier',
              'totalStorageSpaceInBytes',
              'udid',
              'userDisplayName',
              'userId',
              'userPrincipalName',
              'wiFiMacAddress',
              'deviceCompliancePolicyStates',
              'deviceConfigurationStates',
              'deviceCategory',
              'users',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'deviceCompliancePolicyStates',
              'deviceConfigurationStates',
              'deviceCategory',
              'users',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesCount: t.procedure
    .input(
      z.object({
        'detectedApp-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesManagedDeviceId: t.procedure
    .input(
      z.object({
        'detectedApp-id': z.string(),
        'managedDevice-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'activationLockBypassCode',
              'androidSecurityPatchLevel',
              'azureADDeviceId',
              'azureADRegistered',
              'complianceGracePeriodExpirationDateTime',
              'complianceState',
              'configurationManagerClientEnabledFeatures',
              'deviceActionResults',
              'deviceCategoryDisplayName',
              'deviceEnrollmentType',
              'deviceHealthAttestationState',
              'deviceName',
              'deviceRegistrationState',
              'easActivated',
              'easActivationDateTime',
              'easDeviceId',
              'emailAddress',
              'enrolledDateTime',
              'ethernetMacAddress',
              'exchangeAccessState',
              'exchangeAccessStateReason',
              'exchangeLastSuccessfulSyncDateTime',
              'freeStorageSpaceInBytes',
              'iccid',
              'imei',
              'isEncrypted',
              'isSupervised',
              'jailBroken',
              'lastSyncDateTime',
              'managedDeviceName',
              'managedDeviceOwnerType',
              'managementAgent',
              'managementCertificateExpirationDate',
              'manufacturer',
              'meid',
              'model',
              'notes',
              'operatingSystem',
              'osVersion',
              'partnerReportedThreatState',
              'phoneNumber',
              'physicalMemoryInBytes',
              'remoteAssistanceSessionErrorDetails',
              'remoteAssistanceSessionUrl',
              'requireUserEnrollmentApproval',
              'serialNumber',
              'subscriberCarrier',
              'totalStorageSpaceInBytes',
              'udid',
              'userDisplayName',
              'userId',
              'userPrincipalName',
              'wiFiMacAddress',
              'deviceCompliancePolicyStates',
              'deviceConfigurationStates',
              'deviceCategory',
              'users',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'deviceCompliancePolicyStates',
              'deviceConfigurationStates',
              'deviceCategory',
              'users',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategories: t.procedure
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'description', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCategories: t.procedure
    .input(MicrosoftGraphDeviceCategorySchema)
    .output(MicrosoftGraphDeviceCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategoriesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(
      z.object({
        'deviceCategory-id': z.string(),
        $select: z
          .array(z.enum(['id', 'description', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(z.object({ 'deviceCategory-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(z.object({ 'deviceCategory-id': z.string(), body: MicrosoftGraphDeviceCategorySchema }))
    .output(MicrosoftGraphDeviceCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicies: t.procedure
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
              'assignments',
              'deviceSettingStateSummaries',
              'deviceStatuses',
              'deviceStatusOverview',
              'scheduledActionsForRule',
              'userStatuses',
              'userStatusOverview',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignments',
              'deviceSettingStateSummaries',
              'deviceStatuses',
              'deviceStatusOverview',
              'scheduledActionsForRule',
              'userStatuses',
              'userStatusOverview',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePolicies: t.procedure
    .input(MicrosoftGraphDeviceCompliancePolicySchema)
    .output(MicrosoftGraphDeviceCompliancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'version',
              'assignments',
              'deviceSettingStateSummaries',
              'deviceStatuses',
              'deviceStatusOverview',
              'scheduledActionsForRule',
              'userStatuses',
              'userStatusOverview',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignments',
              'deviceSettingStateSummaries',
              'deviceStatuses',
              'deviceStatusOverview',
              'scheduledActionsForRule',
              'userStatuses',
              'userStatusOverview',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(z.object({ 'deviceCompliancePolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
        body: MicrosoftGraphDeviceCompliancePolicySchema,
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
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
    .output(MicrosoftGraphDeviceCompliancePolicyAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
        body: MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsCount: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceCompliancePolicyAssignment-id': z.string(),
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
      .output(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceCompliancePolicyAssignment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceCompliancePolicyAssignment-id': z.string(),
          body: MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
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
                'compliantDeviceCount',
                'compliantDeviceCount desc',
                'conflictDeviceCount',
                'conflictDeviceCount desc',
                'errorDeviceCount',
                'errorDeviceCount desc',
                'instancePath',
                'instancePath desc',
                'nonCompliantDeviceCount',
                'nonCompliantDeviceCount desc',
                'notApplicableDeviceCount',
                'notApplicableDeviceCount desc',
                'remediatedDeviceCount',
                'remediatedDeviceCount desc',
                'settingName',
                'settingName desc',
                'unknownDeviceCount',
                'unknownDeviceCount desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'compliantDeviceCount',
                'conflictDeviceCount',
                'errorDeviceCount',
                'instancePath',
                'nonCompliantDeviceCount',
                'notApplicableDeviceCount',
                'remediatedDeviceCount',
                'settingName',
                'unknownDeviceCount',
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
      .output(MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          body: MicrosoftGraphSettingStateDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesCount:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'settingStateDeviceSummary-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'compliantDeviceCount',
                'conflictDeviceCount',
                'errorDeviceCount',
                'instancePath',
                'nonCompliantDeviceCount',
                'notApplicableDeviceCount',
                'remediatedDeviceCount',
                'settingName',
                'unknownDeviceCount',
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
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'settingStateDeviceSummary-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'settingStateDeviceSummary-id': z.string(),
          body: MicrosoftGraphSettingStateDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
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
      .output(MicrosoftGraphDeviceComplianceDeviceOverviewSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure.input(z.object({ 'deviceCompliancePolicy-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          body: MicrosoftGraphDeviceComplianceDeviceOverviewSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceDeviceOverviewSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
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
    .output(MicrosoftGraphDeviceComplianceDeviceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
        body: MicrosoftGraphDeviceComplianceDeviceStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceComplianceDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesCount:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceDeviceStatus-id': z.string(),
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
      .output(MicrosoftGraphDeviceComplianceDeviceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceDeviceStatus-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceDeviceStatus-id': z.string(),
          body: MicrosoftGraphDeviceComplianceDeviceStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceDeviceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdMicrosoftGraphAssign:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          assignments: z
            .array(
              z.union([
                MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
                z.object({}).nullable(),
              ]),
            )
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdMicrosoftGraphScheduleActionsForRules:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          deviceComplianceScheduledActionForRules: z
            .array(
              z.union([
                MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
                z.object({}).nullable(),
              ]),
            )
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'ruleName', 'ruleName desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'ruleName', 'scheduledActionConfigurations']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'scheduledActionConfigurations']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          body: MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleCount:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceScheduledActionForRule-id': z.string(),
          $select: z
            .array(z.enum(['id', 'ruleName', 'scheduledActionConfigurations']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'scheduledActionConfigurations']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceScheduledActionForRule-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceScheduledActionForRule-id': z.string(),
          body: MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurations:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceScheduledActionForRule-id': z.string(),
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
                'actionType',
                'actionType desc',
                'gracePeriodHours',
                'gracePeriodHours desc',
                'notificationMessageCCList',
                'notificationMessageCCList desc',
                'notificationTemplateId',
                'notificationTemplateId desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'actionType',
                'gracePeriodHours',
                'notificationMessageCCList',
                'notificationTemplateId',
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
      .output(MicrosoftGraphDeviceComplianceActionItemCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurations:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceScheduledActionForRule-id': z.string(),
          body: MicrosoftGraphDeviceComplianceActionItemSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceActionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsCount:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceScheduledActionForRule-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceScheduledActionForRule-id': z.string(),
          'deviceComplianceActionItem-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'actionType',
                'gracePeriodHours',
                'notificationMessageCCList',
                'notificationTemplateId',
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
      .output(MicrosoftGraphDeviceComplianceActionItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceScheduledActionForRule-id': z.string(),
          'deviceComplianceActionItem-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceScheduledActionForRule-id': z.string(),
          'deviceComplianceActionItem-id': z.string(),
          body: MicrosoftGraphDeviceComplianceActionItemSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceActionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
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
    .output(MicrosoftGraphDeviceComplianceUserOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview:
    t.procedure.input(z.object({ 'deviceCompliancePolicy-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          body: MicrosoftGraphDeviceComplianceUserOverviewSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceUserOverviewSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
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
    .output(MicrosoftGraphDeviceComplianceUserStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
        body: MicrosoftGraphDeviceComplianceUserStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceComplianceUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesCount: t.procedure
    .input(
      z.object({
        'deviceCompliancePolicy-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceUserStatus-id': z.string(),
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
      .output(MicrosoftGraphDeviceComplianceUserStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceUserStatus-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicy-id': z.string(),
          'deviceComplianceUserStatus-id': z.string(),
          body: MicrosoftGraphDeviceComplianceUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'compliantDeviceCount',
              'configManagerCount',
              'conflictDeviceCount',
              'errorDeviceCount',
              'inGracePeriodCount',
              'nonCompliantDeviceCount',
              'notApplicableDeviceCount',
              'remediatedDeviceCount',
              'unknownDeviceCount',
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
    .output(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure
    .input(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema)
    .output(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummaries: t.procedure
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
              'compliantDeviceCount',
              'compliantDeviceCount desc',
              'conflictDeviceCount',
              'conflictDeviceCount desc',
              'errorDeviceCount',
              'errorDeviceCount desc',
              'nonCompliantDeviceCount',
              'nonCompliantDeviceCount desc',
              'notApplicableDeviceCount',
              'notApplicableDeviceCount desc',
              'platformType',
              'platformType desc',
              'remediatedDeviceCount',
              'remediatedDeviceCount desc',
              'setting',
              'setting desc',
              'settingName',
              'settingName desc',
              'unknownDeviceCount',
              'unknownDeviceCount desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'compliantDeviceCount',
              'conflictDeviceCount',
              'errorDeviceCount',
              'nonCompliantDeviceCount',
              'notApplicableDeviceCount',
              'platformType',
              'remediatedDeviceCount',
              'setting',
              'settingName',
              'unknownDeviceCount',
              'deviceComplianceSettingStates',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'deviceComplianceSettingStates']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicySettingStateSummaryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePolicySettingStateSummaries: t.procedure
    .input(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
    .output(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicySettingStateSummary-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'compliantDeviceCount',
                'conflictDeviceCount',
                'errorDeviceCount',
                'nonCompliantDeviceCount',
                'notApplicableDeviceCount',
                'platformType',
                'remediatedDeviceCount',
                'setting',
                'settingName',
                'unknownDeviceCount',
                'deviceComplianceSettingStates',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'deviceComplianceSettingStates']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(z.object({ 'deviceCompliancePolicySettingStateSummary-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicySettingStateSummary-id': z.string(),
          body: MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema,
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStates:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicySettingStateSummary-id': z.string(),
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
                'deviceId',
                'deviceId desc',
                'deviceModel',
                'deviceModel desc',
                'deviceName',
                'deviceName desc',
                'setting',
                'setting desc',
                'settingName',
                'settingName desc',
                'state',
                'state desc',
                'userEmail',
                'userEmail desc',
                'userId',
                'userId desc',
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
                'deviceId',
                'deviceModel',
                'deviceName',
                'setting',
                'settingName',
                'state',
                'userEmail',
                'userId',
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
      .output(MicrosoftGraphDeviceComplianceSettingStateCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStates:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicySettingStateSummary-id': z.string(),
          body: MicrosoftGraphDeviceComplianceSettingStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceSettingStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesCount:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicySettingStateSummary-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicySettingStateSummary-id': z.string(),
          'deviceComplianceSettingState-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'complianceGracePeriodExpirationDateTime',
                'deviceId',
                'deviceModel',
                'deviceName',
                'setting',
                'settingName',
                'state',
                'userEmail',
                'userId',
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
      .output(MicrosoftGraphDeviceComplianceSettingStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicySettingStateSummary-id': z.string(),
          'deviceComplianceSettingState-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        z.object({
          'deviceCompliancePolicySettingStateSummary-id': z.string(),
          'deviceComplianceSettingState-id': z.string(),
          body: MicrosoftGraphDeviceComplianceSettingStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceSettingStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'compliantDeviceCount',
              'conflictDeviceCount',
              'errorDeviceCount',
              'nonCompliantDeviceCount',
              'notApplicableDeviceCount',
              'remediatedDeviceCount',
              'unknownDeviceCount',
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
    .output(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure
    .input(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema)
    .output(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurations: t.procedure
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
              'assignments',
              'deviceSettingStateSummaries',
              'deviceStatuses',
              'deviceStatusOverview',
              'userStatuses',
              'userStatusOverview',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignments',
              'deviceSettingStateSummaries',
              'deviceStatuses',
              'deviceStatusOverview',
              'userStatuses',
              'userStatusOverview',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurations: t.procedure
    .input(MicrosoftGraphDeviceConfigurationSchema)
    .output(MicrosoftGraphDeviceConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'version',
              'assignments',
              'deviceSettingStateSummaries',
              'deviceStatuses',
              'deviceStatusOverview',
              'userStatuses',
              'userStatusOverview',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'assignments',
              'deviceSettingStateSummaries',
              'deviceStatuses',
              'deviceStatusOverview',
              'userStatuses',
              'userStatusOverview',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(z.object({ 'deviceConfiguration-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        body: MicrosoftGraphDeviceConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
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
    .output(MicrosoftGraphDeviceConfigurationAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        body: MicrosoftGraphDeviceConfigurationAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsCount: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'deviceConfigurationAssignment-id': z.string(),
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
      .output(MicrosoftGraphDeviceConfigurationAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'deviceConfigurationAssignment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'deviceConfigurationAssignment-id': z.string(),
          body: MicrosoftGraphDeviceConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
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
                'compliantDeviceCount',
                'compliantDeviceCount desc',
                'conflictDeviceCount',
                'conflictDeviceCount desc',
                'errorDeviceCount',
                'errorDeviceCount desc',
                'instancePath',
                'instancePath desc',
                'nonCompliantDeviceCount',
                'nonCompliantDeviceCount desc',
                'notApplicableDeviceCount',
                'notApplicableDeviceCount desc',
                'remediatedDeviceCount',
                'remediatedDeviceCount desc',
                'settingName',
                'settingName desc',
                'unknownDeviceCount',
                'unknownDeviceCount desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'compliantDeviceCount',
                'conflictDeviceCount',
                'errorDeviceCount',
                'instancePath',
                'nonCompliantDeviceCount',
                'notApplicableDeviceCount',
                'remediatedDeviceCount',
                'settingName',
                'unknownDeviceCount',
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
      .output(MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          body: MicrosoftGraphSettingStateDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesCount:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'settingStateDeviceSummary-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'compliantDeviceCount',
                'conflictDeviceCount',
                'errorDeviceCount',
                'instancePath',
                'nonCompliantDeviceCount',
                'notApplicableDeviceCount',
                'remediatedDeviceCount',
                'settingName',
                'unknownDeviceCount',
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
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'settingStateDeviceSummary-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'settingStateDeviceSummary-id': z.string(),
          body: MicrosoftGraphSettingStateDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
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
    .output(MicrosoftGraphDeviceConfigurationDeviceOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(z.object({ 'deviceConfiguration-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        body: MicrosoftGraphDeviceConfigurationDeviceOverviewSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationDeviceOverviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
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
    .output(MicrosoftGraphDeviceConfigurationDeviceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        body: MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesCount: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'deviceConfigurationDeviceStatus-id': z.string(),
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
      .output(MicrosoftGraphDeviceConfigurationDeviceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'deviceConfigurationDeviceStatus-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'deviceConfigurationDeviceStatus-id': z.string(),
          body: MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationDeviceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphAssign: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        assignments: z
          .array(
            z.union([MicrosoftGraphDeviceConfigurationAssignmentSchema, z.object({}).nullable()]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(
              z.union([MicrosoftGraphDeviceConfigurationAssignmentSchema, z.object({}).nullable()]),
            )
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphGetOmaSettingPlainTextValueSecretReferenceValueIdSecretReferenceValueId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          secretReferenceValueId: z.string().nullable(),
        }),
      )
      .output(z.object({ value: z.string().nullable().exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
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
    .output(MicrosoftGraphDeviceConfigurationUserOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(z.object({ 'deviceConfiguration-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        body: MicrosoftGraphDeviceConfigurationUserOverviewSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationUserOverviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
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
    .output(MicrosoftGraphDeviceConfigurationUserStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        body: MicrosoftGraphDeviceConfigurationUserStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesCount: t.procedure
    .input(
      z.object({
        'deviceConfiguration-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'deviceConfigurationUserStatus-id': z.string(),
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
      .output(MicrosoftGraphDeviceConfigurationUserStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'deviceConfigurationUserStatus-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        z.object({
          'deviceConfiguration-id': z.string(),
          'deviceConfigurationUserStatus-id': z.string(),
          body: MicrosoftGraphDeviceConfigurationUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurations: t.procedure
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
              'priority',
              'priority desc',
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
              'priority',
              'version',
              'assignments',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceEnrollmentConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceEnrollmentConfigurations: t.procedure
    .input(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
    .output(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceEnrollmentConfigurationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(
      z.object({
        'deviceEnrollmentConfiguration-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'priority',
              'version',
              'assignments',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'assignments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(z.object({ 'deviceEnrollmentConfiguration-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(
      z.object({
        'deviceEnrollmentConfiguration-id': z.string(),
        body: MicrosoftGraphDeviceEnrollmentConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignments:
    t.procedure
      .input(
        z.object({
          'deviceEnrollmentConfiguration-id': z.string(),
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
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignments:
    t.procedure
      .input(
        z.object({
          'deviceEnrollmentConfiguration-id': z.string(),
          body: MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsCount:
    t.procedure
      .input(
        z.object({
          'deviceEnrollmentConfiguration-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        z.object({
          'deviceEnrollmentConfiguration-id': z.string(),
          'enrollmentConfigurationAssignment-id': z.string(),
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
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        z.object({
          'deviceEnrollmentConfiguration-id': z.string(),
          'enrollmentConfigurationAssignment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        z.object({
          'deviceEnrollmentConfiguration-id': z.string(),
          'enrollmentConfigurationAssignment-id': z.string(),
          body: MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdMicrosoftGraphAssign:
    t.procedure
      .input(
        z.object({
          'deviceEnrollmentConfiguration-id': z.string(),
          enrollmentConfigurationAssignments: z
            .array(
              z.union([
                MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
                z.object({}).nullable(),
              ]),
            )
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdMicrosoftGraphSetPriority:
    t.procedure
      .input(
        z.object({
          'deviceEnrollmentConfiguration-id': z.string(),
          priority: z.int32().min(-2147483648).max(2147483647).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceManagementPartners: t.procedure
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
              'groupsRequiringPartnerEnrollment',
              'groupsRequiringPartnerEnrollment desc',
              'isConfigured',
              'isConfigured desc',
              'lastHeartbeatDateTime',
              'lastHeartbeatDateTime desc',
              'partnerAppType',
              'partnerAppType desc',
              'partnerState',
              'partnerState desc',
              'singleTenantAppId',
              'singleTenantAppId desc',
              'whenPartnerDevicesWillBeMarkedAsNonCompliantDateTime',
              'whenPartnerDevicesWillBeMarkedAsNonCompliantDateTime desc',
              'whenPartnerDevicesWillBeRemovedDateTime',
              'whenPartnerDevicesWillBeRemovedDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'displayName',
              'groupsRequiringPartnerEnrollment',
              'isConfigured',
              'lastHeartbeatDateTime',
              'partnerAppType',
              'partnerState',
              'singleTenantAppId',
              'whenPartnerDevicesWillBeMarkedAsNonCompliantDateTime',
              'whenPartnerDevicesWillBeRemovedDateTime',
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
    .output(MicrosoftGraphDeviceManagementPartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceManagementPartners: t.procedure
    .input(MicrosoftGraphDeviceManagementPartnerSchema)
    .output(MicrosoftGraphDeviceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceManagementPartnersCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(
      z.object({
        'deviceManagementPartner-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'displayName',
              'groupsRequiringPartnerEnrollment',
              'isConfigured',
              'lastHeartbeatDateTime',
              'partnerAppType',
              'partnerState',
              'singleTenantAppId',
              'whenPartnerDevicesWillBeMarkedAsNonCompliantDateTime',
              'whenPartnerDevicesWillBeRemovedDateTime',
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
    .output(MicrosoftGraphDeviceManagementPartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(z.object({ 'deviceManagementPartner-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(
      z.object({
        'deviceManagementPartner-id': z.string(),
        body: MicrosoftGraphDeviceManagementPartnerSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceManagementPartnersDeviceManagementPartnerIdMicrosoftGraphTerminate:
    t.procedure.input(z.object({ 'deviceManagementPartner-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementExchangeConnectors: t.procedure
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
              'connectorServerName',
              'connectorServerName desc',
              'exchangeAlias',
              'exchangeAlias desc',
              'exchangeConnectorType',
              'exchangeConnectorType desc',
              'exchangeOrganization',
              'exchangeOrganization desc',
              'lastSyncDateTime',
              'lastSyncDateTime desc',
              'primarySmtpAddress',
              'primarySmtpAddress desc',
              'serverName',
              'serverName desc',
              'status',
              'status desc',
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
              'connectorServerName',
              'exchangeAlias',
              'exchangeConnectorType',
              'exchangeOrganization',
              'lastSyncDateTime',
              'primarySmtpAddress',
              'serverName',
              'status',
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
    .output(MicrosoftGraphDeviceManagementExchangeConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementExchangeConnectors: t.procedure
    .input(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
    .output(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementExchangeConnectorsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(
      z.object({
        'deviceManagementExchangeConnector-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'connectorServerName',
              'exchangeAlias',
              'exchangeConnectorType',
              'exchangeOrganization',
              'lastSyncDateTime',
              'primarySmtpAddress',
              'serverName',
              'status',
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
    .output(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(z.object({ 'deviceManagementExchangeConnector-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(
      z.object({
        'deviceManagementExchangeConnector-id': z.string(),
        body: MicrosoftGraphDeviceManagementExchangeConnectorSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorIdMicrosoftGraphSync:
    t.procedure
      .input(
        z.object({
          'deviceManagementExchangeConnector-id': z.string(),
          syncType: MicrosoftGraphDeviceManagementExchangeConnectorSyncTypeSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentities: t.procedure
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
              'assignedUserPrincipalName',
              'assignedUserPrincipalName desc',
              'groupTag',
              'groupTag desc',
              'hardwareIdentifier',
              'hardwareIdentifier desc',
              'importId',
              'importId desc',
              'productKey',
              'productKey desc',
              'serialNumber',
              'serialNumber desc',
              'state',
              'state desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'assignedUserPrincipalName',
              'groupTag',
              'hardwareIdentifier',
              'importId',
              'productKey',
              'serialNumber',
              'state',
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
    .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentityCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementImportedWindowsAutopilotDeviceIdentities: t.procedure
    .input(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
    .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentitiesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementImportedWindowsAutopilotDeviceIdentitiesMicrosoftGraphImport: t.procedure
    .input(
      z.object({
        importedWindowsAutopilotDeviceIdentities: z
          .array(
            z.union([
              MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
              z.object({}).nullable(),
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(
              z.union([
                MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
                z.object({}).nullable(),
              ]),
            )
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        z.object({
          'importedWindowsAutopilotDeviceIdentity-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'assignedUserPrincipalName',
                'groupTag',
                'hardwareIdentifier',
                'importId',
                'productKey',
                'serialNumber',
                'state',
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
      .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(z.object({ 'importedWindowsAutopilotDeviceIdentity-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        z.object({
          'importedWindowsAutopilotDeviceIdentity-id': z.string(),
          body: MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
        }),
      )
      .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementIosUpdateStatuses: t.procedure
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
              'complianceGracePeriodExpirationDateTime',
              'complianceGracePeriodExpirationDateTime desc',
              'deviceDisplayName',
              'deviceDisplayName desc',
              'deviceId',
              'deviceId desc',
              'deviceModel',
              'deviceModel desc',
              'installStatus',
              'installStatus desc',
              'lastReportedDateTime',
              'lastReportedDateTime desc',
              'osVersion',
              'osVersion desc',
              'status',
              'status desc',
              'userId',
              'userId desc',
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
              'deviceId',
              'deviceModel',
              'installStatus',
              'lastReportedDateTime',
              'osVersion',
              'status',
              'userId',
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
    .output(MicrosoftGraphIosUpdateDeviceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementIosUpdateStatuses: t.procedure
    .input(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .output(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementIosUpdateStatusesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(
      z.object({
        'iosUpdateDeviceStatus-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'complianceGracePeriodExpirationDateTime',
              'deviceDisplayName',
              'deviceId',
              'deviceModel',
              'installStatus',
              'lastReportedDateTime',
              'osVersion',
              'status',
              'userId',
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
    .output(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(z.object({ 'iosUpdateDeviceStatus-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(
      z.object({
        'iosUpdateDeviceStatus-id': z.string(),
        body: MicrosoftGraphIosUpdateDeviceStatusSchema,
      }),
    )
    .output(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDeviceOverview: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'deviceExchangeAccessStateSummary',
              'deviceOperatingSystemSummary',
              'dualEnrolledDeviceCount',
              'enrolledDeviceCount',
              'mdmEnrolledCount',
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
    .output(MicrosoftGraphManagedDeviceOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevices: t.procedure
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
              'activationLockBypassCode',
              'activationLockBypassCode desc',
              'androidSecurityPatchLevel',
              'androidSecurityPatchLevel desc',
              'azureADDeviceId',
              'azureADDeviceId desc',
              'azureADRegistered',
              'azureADRegistered desc',
              'complianceGracePeriodExpirationDateTime',
              'complianceGracePeriodExpirationDateTime desc',
              'complianceState',
              'complianceState desc',
              'configurationManagerClientEnabledFeatures',
              'configurationManagerClientEnabledFeatures desc',
              'deviceActionResults',
              'deviceActionResults desc',
              'deviceCategoryDisplayName',
              'deviceCategoryDisplayName desc',
              'deviceEnrollmentType',
              'deviceEnrollmentType desc',
              'deviceHealthAttestationState',
              'deviceHealthAttestationState desc',
              'deviceName',
              'deviceName desc',
              'deviceRegistrationState',
              'deviceRegistrationState desc',
              'easActivated',
              'easActivated desc',
              'easActivationDateTime',
              'easActivationDateTime desc',
              'easDeviceId',
              'easDeviceId desc',
              'emailAddress',
              'emailAddress desc',
              'enrolledDateTime',
              'enrolledDateTime desc',
              'ethernetMacAddress',
              'ethernetMacAddress desc',
              'exchangeAccessState',
              'exchangeAccessState desc',
              'exchangeAccessStateReason',
              'exchangeAccessStateReason desc',
              'exchangeLastSuccessfulSyncDateTime',
              'exchangeLastSuccessfulSyncDateTime desc',
              'freeStorageSpaceInBytes',
              'freeStorageSpaceInBytes desc',
              'iccid',
              'iccid desc',
              'imei',
              'imei desc',
              'isEncrypted',
              'isEncrypted desc',
              'isSupervised',
              'isSupervised desc',
              'jailBroken',
              'jailBroken desc',
              'lastSyncDateTime',
              'lastSyncDateTime desc',
              'managedDeviceName',
              'managedDeviceName desc',
              'managedDeviceOwnerType',
              'managedDeviceOwnerType desc',
              'managementAgent',
              'managementAgent desc',
              'managementCertificateExpirationDate',
              'managementCertificateExpirationDate desc',
              'manufacturer',
              'manufacturer desc',
              'meid',
              'meid desc',
              'model',
              'model desc',
              'notes',
              'notes desc',
              'operatingSystem',
              'operatingSystem desc',
              'osVersion',
              'osVersion desc',
              'partnerReportedThreatState',
              'partnerReportedThreatState desc',
              'phoneNumber',
              'phoneNumber desc',
              'physicalMemoryInBytes',
              'physicalMemoryInBytes desc',
              'remoteAssistanceSessionErrorDetails',
              'remoteAssistanceSessionErrorDetails desc',
              'remoteAssistanceSessionUrl',
              'remoteAssistanceSessionUrl desc',
              'requireUserEnrollmentApproval',
              'requireUserEnrollmentApproval desc',
              'serialNumber',
              'serialNumber desc',
              'subscriberCarrier',
              'subscriberCarrier desc',
              'totalStorageSpaceInBytes',
              'totalStorageSpaceInBytes desc',
              'udid',
              'udid desc',
              'userDisplayName',
              'userDisplayName desc',
              'userId',
              'userId desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'wiFiMacAddress',
              'wiFiMacAddress desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'activationLockBypassCode',
              'androidSecurityPatchLevel',
              'azureADDeviceId',
              'azureADRegistered',
              'complianceGracePeriodExpirationDateTime',
              'complianceState',
              'configurationManagerClientEnabledFeatures',
              'deviceActionResults',
              'deviceCategoryDisplayName',
              'deviceEnrollmentType',
              'deviceHealthAttestationState',
              'deviceName',
              'deviceRegistrationState',
              'easActivated',
              'easActivationDateTime',
              'easDeviceId',
              'emailAddress',
              'enrolledDateTime',
              'ethernetMacAddress',
              'exchangeAccessState',
              'exchangeAccessStateReason',
              'exchangeLastSuccessfulSyncDateTime',
              'freeStorageSpaceInBytes',
              'iccid',
              'imei',
              'isEncrypted',
              'isSupervised',
              'jailBroken',
              'lastSyncDateTime',
              'managedDeviceName',
              'managedDeviceOwnerType',
              'managementAgent',
              'managementCertificateExpirationDate',
              'manufacturer',
              'meid',
              'model',
              'notes',
              'operatingSystem',
              'osVersion',
              'partnerReportedThreatState',
              'phoneNumber',
              'physicalMemoryInBytes',
              'remoteAssistanceSessionErrorDetails',
              'remoteAssistanceSessionUrl',
              'requireUserEnrollmentApproval',
              'serialNumber',
              'subscriberCarrier',
              'totalStorageSpaceInBytes',
              'udid',
              'userDisplayName',
              'userId',
              'userPrincipalName',
              'wiFiMacAddress',
              'deviceCompliancePolicyStates',
              'deviceConfigurationStates',
              'deviceCategory',
              'users',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'deviceCompliancePolicyStates',
              'deviceConfigurationStates',
              'deviceCategory',
              'users',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevices: t.procedure
    .input(MicrosoftGraphManagedDeviceSchema)
    .output(MicrosoftGraphManagedDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'activationLockBypassCode',
              'androidSecurityPatchLevel',
              'azureADDeviceId',
              'azureADRegistered',
              'complianceGracePeriodExpirationDateTime',
              'complianceState',
              'configurationManagerClientEnabledFeatures',
              'deviceActionResults',
              'deviceCategoryDisplayName',
              'deviceEnrollmentType',
              'deviceHealthAttestationState',
              'deviceName',
              'deviceRegistrationState',
              'easActivated',
              'easActivationDateTime',
              'easDeviceId',
              'emailAddress',
              'enrolledDateTime',
              'ethernetMacAddress',
              'exchangeAccessState',
              'exchangeAccessStateReason',
              'exchangeLastSuccessfulSyncDateTime',
              'freeStorageSpaceInBytes',
              'iccid',
              'imei',
              'isEncrypted',
              'isSupervised',
              'jailBroken',
              'lastSyncDateTime',
              'managedDeviceName',
              'managedDeviceOwnerType',
              'managementAgent',
              'managementCertificateExpirationDate',
              'manufacturer',
              'meid',
              'model',
              'notes',
              'operatingSystem',
              'osVersion',
              'partnerReportedThreatState',
              'phoneNumber',
              'physicalMemoryInBytes',
              'remoteAssistanceSessionErrorDetails',
              'remoteAssistanceSessionUrl',
              'requireUserEnrollmentApproval',
              'serialNumber',
              'subscriberCarrier',
              'totalStorageSpaceInBytes',
              'udid',
              'userDisplayName',
              'userId',
              'userPrincipalName',
              'wiFiMacAddress',
              'deviceCompliancePolicyStates',
              'deviceConfigurationStates',
              'deviceCategory',
              'users',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'deviceCompliancePolicyStates',
              'deviceConfigurationStates',
              'deviceCategory',
              'users',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphManagedDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(z.object({ 'managedDevice-id': z.string(), body: MicrosoftGraphManagedDeviceSchema }))
    .output(MicrosoftGraphManagedDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
        $select: z
          .array(z.enum(['id', 'description', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(z.object({ 'managedDevice-id': z.string(), body: MicrosoftGraphDeviceCategorySchema }))
    .output(MicrosoftGraphDeviceCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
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
              'platformType',
              'platformType desc',
              'settingCount',
              'settingCount desc',
              'settingStates',
              'settingStates desc',
              'state',
              'state desc',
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
              'displayName',
              'platformType',
              'settingCount',
              'settingStates',
              'state',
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
    .output(MicrosoftGraphDeviceCompliancePolicyStateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
        body: MicrosoftGraphDeviceCompliancePolicyStateSchema,
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesCount: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        z.object({
          'managedDevice-id': z.string(),
          'deviceCompliancePolicyState-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'displayName',
                'platformType',
                'settingCount',
                'settingStates',
                'state',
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
      .output(MicrosoftGraphDeviceCompliancePolicyStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        z.object({ 'managedDevice-id': z.string(), 'deviceCompliancePolicyState-id': z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        z.object({
          'managedDevice-id': z.string(),
          'deviceCompliancePolicyState-id': z.string(),
          body: MicrosoftGraphDeviceCompliancePolicyStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicyStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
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
              'platformType',
              'platformType desc',
              'settingCount',
              'settingCount desc',
              'settingStates',
              'settingStates desc',
              'state',
              'state desc',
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
              'displayName',
              'platformType',
              'settingCount',
              'settingStates',
              'state',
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
    .output(MicrosoftGraphDeviceConfigurationStateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
        body: MicrosoftGraphDeviceConfigurationStateSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesCount: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        z.object({
          'managedDevice-id': z.string(),
          'deviceConfigurationState-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'displayName',
                'platformType',
                'settingCount',
                'settingStates',
                'state',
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
      .output(MicrosoftGraphDeviceConfigurationStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        z.object({ 'managedDevice-id': z.string(), 'deviceConfigurationState-id': z.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        z.object({
          'managedDevice-id': z.string(),
          'deviceConfigurationState-id': z.string(),
          body: MicrosoftGraphDeviceConfigurationStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphBypassActivationLock: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphCleanWindowsDevice: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
        keepUserData: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDeleteUserFromSharedAppleDevice:
    t.procedure
      .input(
        z.object({
          'managedDevice-id': z.string(),
          userPrincipalName: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDisableLostMode: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLocateDevice: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLogoutSharedAppleDeviceActiveUser:
    t.procedure.input(z.object({ 'managedDevice-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRebootNow: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRecoverPasscode: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRemoteLock: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRequestRemoteAssistance:
    t.procedure.input(z.object({ 'managedDevice-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphResetPasscode: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRetire: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphShutDown: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphSyncDevice: t.procedure
    .input(z.object({ 'managedDevice-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphUpdateWindowsDeviceAccount:
    t.procedure
      .input(
        z.object({
          'managedDevice-id': z.string(),
          updateWindowsDeviceAccountActionParameter: z
            .union([
              MicrosoftGraphUpdateWindowsDeviceAccountActionParameterSchema,
              z.object({}).nullable(),
            ])
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderScan: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
        quickScan: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderUpdateSignatures:
    t.procedure.input(z.object({ 'managedDevice-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWipe: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
        keepEnrollmentData: z.boolean().nullable().default(false).exactOptional(),
        keepUserData: z.boolean().nullable().default(false).exactOptional(),
        macOsUnlockCode: z.string().nullable().exactOptional(),
        persistEsimDataPlan: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdUsers: t.procedure
    .input(
      z.object({
        'managedDevice-id': z.string(),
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
              'deletedDateTime',
              'deletedDateTime desc',
              'accountEnabled',
              'accountEnabled desc',
              'ageGroup',
              'ageGroup desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'assignedPlans',
              'assignedPlans desc',
              'authorizationInfo',
              'authorizationInfo desc',
              'businessPhones',
              'businessPhones desc',
              'city',
              'city desc',
              'companyName',
              'companyName desc',
              'consentProvidedForMinor',
              'consentProvidedForMinor desc',
              'country',
              'country desc',
              'createdDateTime',
              'createdDateTime desc',
              'creationType',
              'creationType desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'employeeHireDate',
              'employeeHireDate desc',
              'employeeId',
              'employeeId desc',
              'employeeLeaveDateTime',
              'employeeLeaveDateTime desc',
              'employeeOrgData',
              'employeeOrgData desc',
              'employeeType',
              'employeeType desc',
              'externalUserState',
              'externalUserState desc',
              'externalUserStateChangeDateTime',
              'externalUserStateChangeDateTime desc',
              'faxNumber',
              'faxNumber desc',
              'givenName',
              'givenName desc',
              'identities',
              'identities desc',
              'imAddresses',
              'imAddresses desc',
              'isResourceAccount',
              'isResourceAccount desc',
              'jobTitle',
              'jobTitle desc',
              'lastPasswordChangeDateTime',
              'lastPasswordChangeDateTime desc',
              'legalAgeGroupClassification',
              'legalAgeGroupClassification desc',
              'licenseAssignmentStates',
              'licenseAssignmentStates desc',
              'mail',
              'mail desc',
              'mailNickname',
              'mailNickname desc',
              'mobilePhone',
              'mobilePhone desc',
              'officeLocation',
              'officeLocation desc',
              'onPremisesDistinguishedName',
              'onPremisesDistinguishedName desc',
              'onPremisesDomainName',
              'onPremisesDomainName desc',
              'onPremisesExtensionAttributes',
              'onPremisesExtensionAttributes desc',
              'onPremisesImmutableId',
              'onPremisesImmutableId desc',
              'onPremisesLastSyncDateTime',
              'onPremisesLastSyncDateTime desc',
              'onPremisesProvisioningErrors',
              'onPremisesProvisioningErrors desc',
              'onPremisesSamAccountName',
              'onPremisesSamAccountName desc',
              'onPremisesSecurityIdentifier',
              'onPremisesSecurityIdentifier desc',
              'onPremisesSyncEnabled',
              'onPremisesSyncEnabled desc',
              'onPremisesUserPrincipalName',
              'onPremisesUserPrincipalName desc',
              'otherMails',
              'otherMails desc',
              'passwordPolicies',
              'passwordPolicies desc',
              'passwordProfile',
              'passwordProfile desc',
              'postalCode',
              'postalCode desc',
              'preferredDataLocation',
              'preferredDataLocation desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'proxyAddresses',
              'proxyAddresses desc',
              'securityIdentifier',
              'securityIdentifier desc',
              'showInAddressList',
              'showInAddressList desc',
              'signInSessionsValidFromDateTime',
              'signInSessionsValidFromDateTime desc',
              'state',
              'state desc',
              'streetAddress',
              'streetAddress desc',
              'surname',
              'surname desc',
              'usageLocation',
              'usageLocation desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'userType',
              'userType desc',
              'mailboxSettings',
              'mailboxSettings desc',
              'deviceEnrollmentLimit',
              'deviceEnrollmentLimit desc',
              'aboutMe',
              'aboutMe desc',
              'birthday',
              'birthday desc',
              'hireDate',
              'hireDate desc',
              'interests',
              'interests desc',
              'mySite',
              'mySite desc',
              'pastProjects',
              'pastProjects desc',
              'preferredName',
              'preferredName desc',
              'responsibilities',
              'responsibilities desc',
              'schools',
              'schools desc',
              'skills',
              'skills desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'accountEnabled',
              'ageGroup',
              'assignedLicenses',
              'assignedPlans',
              'authorizationInfo',
              'businessPhones',
              'city',
              'companyName',
              'consentProvidedForMinor',
              'country',
              'createdDateTime',
              'creationType',
              'department',
              'displayName',
              'employeeHireDate',
              'employeeId',
              'employeeLeaveDateTime',
              'employeeOrgData',
              'employeeType',
              'externalUserState',
              'externalUserStateChangeDateTime',
              'faxNumber',
              'givenName',
              'identities',
              'imAddresses',
              'isResourceAccount',
              'jobTitle',
              'lastPasswordChangeDateTime',
              'legalAgeGroupClassification',
              'licenseAssignmentStates',
              'mail',
              'mailNickname',
              'mobilePhone',
              'officeLocation',
              'onPremisesDistinguishedName',
              'onPremisesDomainName',
              'onPremisesExtensionAttributes',
              'onPremisesImmutableId',
              'onPremisesLastSyncDateTime',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'onPremisesUserPrincipalName',
              'otherMails',
              'passwordPolicies',
              'passwordProfile',
              'postalCode',
              'preferredDataLocation',
              'preferredLanguage',
              'provisionedPlans',
              'proxyAddresses',
              'securityIdentifier',
              'showInAddressList',
              'signInSessionsValidFromDateTime',
              'state',
              'streetAddress',
              'surname',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'mailboxSettings',
              'deviceEnrollmentLimit',
              'aboutMe',
              'birthday',
              'hireDate',
              'interests',
              'mySite',
              'pastProjects',
              'preferredName',
              'responsibilities',
              'schools',
              'skills',
              'appRoleAssignments',
              'createdObjects',
              'directReports',
              'licenseDetails',
              'manager',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedDevices',
              'ownedObjects',
              'registeredDevices',
              'scopedRoleMemberOf',
              'transitiveMemberOf',
              'calendar',
              'calendarGroups',
              'calendars',
              'calendarView',
              'contactFolders',
              'contacts',
              'events',
              'inferenceClassification',
              'mailFolders',
              'messages',
              'outlook',
              'people',
              'drive',
              'drives',
              'followedSites',
              'extensions',
              'agreementAcceptances',
              'managedDevices',
              'managedAppRegistrations',
              'deviceManagementTroubleshootingEvents',
              'planner',
              'insights',
              'settings',
              'onenote',
              'photo',
              'photos',
              'activities',
              'onlineMeetings',
              'presence',
              'authentication',
              'chats',
              'joinedTeams',
              'teamwork',
              'todo',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appRoleAssignments',
              'createdObjects',
              'directReports',
              'licenseDetails',
              'manager',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedDevices',
              'ownedObjects',
              'registeredDevices',
              'scopedRoleMemberOf',
              'transitiveMemberOf',
              'calendar',
              'calendarGroups',
              'calendars',
              'calendarView',
              'contactFolders',
              'contacts',
              'events',
              'inferenceClassification',
              'mailFolders',
              'messages',
              'outlook',
              'people',
              'drive',
              'drives',
              'followedSites',
              'extensions',
              'agreementAcceptances',
              'managedDevices',
              'managedAppRegistrations',
              'deviceManagementTroubleshootingEvents',
              'planner',
              'insights',
              'settings',
              'onenote',
              'photo',
              'photos',
              'activities',
              'onlineMeetings',
              'presence',
              'authentication',
              'chats',
              'joinedTeams',
              'teamwork',
              'todo',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMicrosoftGraphGetEffectivePermissionsScopeScope: t.procedure
    .input(
      z.object({
        scope: z.string().nullable(),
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
        z.object({
          value: z
            .array(z.union([MicrosoftGraphRolePermissionSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMicrosoftGraphVerifyWindowsEnrollmentAutoDiscoveryDomainNameDomainName:
    t.procedure
      .input(z.object({ domainName: z.string().nullable() }))
      .output(z.object({ value: z.boolean().default(false).exactOptional() }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementMobileThreatDefenseConnectors: t.procedure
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
              'allowPartnerToCollectIOSApplicationMetadata',
              'allowPartnerToCollectIOSApplicationMetadata desc',
              'allowPartnerToCollectIOSPersonalApplicationMetadata',
              'allowPartnerToCollectIOSPersonalApplicationMetadata desc',
              'androidDeviceBlockedOnMissingPartnerData',
              'androidDeviceBlockedOnMissingPartnerData desc',
              'androidEnabled',
              'androidEnabled desc',
              'androidMobileApplicationManagementEnabled',
              'androidMobileApplicationManagementEnabled desc',
              'iosDeviceBlockedOnMissingPartnerData',
              'iosDeviceBlockedOnMissingPartnerData desc',
              'iosEnabled',
              'iosEnabled desc',
              'iosMobileApplicationManagementEnabled',
              'iosMobileApplicationManagementEnabled desc',
              'lastHeartbeatDateTime',
              'lastHeartbeatDateTime desc',
              'microsoftDefenderForEndpointAttachEnabled',
              'microsoftDefenderForEndpointAttachEnabled desc',
              'partnerState',
              'partnerState desc',
              'partnerUnresponsivenessThresholdInDays',
              'partnerUnresponsivenessThresholdInDays desc',
              'partnerUnsupportedOsVersionBlocked',
              'partnerUnsupportedOsVersionBlocked desc',
              'windowsDeviceBlockedOnMissingPartnerData',
              'windowsDeviceBlockedOnMissingPartnerData desc',
              'windowsEnabled',
              'windowsEnabled desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'allowPartnerToCollectIOSApplicationMetadata',
              'allowPartnerToCollectIOSPersonalApplicationMetadata',
              'androidDeviceBlockedOnMissingPartnerData',
              'androidEnabled',
              'androidMobileApplicationManagementEnabled',
              'iosDeviceBlockedOnMissingPartnerData',
              'iosEnabled',
              'iosMobileApplicationManagementEnabled',
              'lastHeartbeatDateTime',
              'microsoftDefenderForEndpointAttachEnabled',
              'partnerState',
              'partnerUnresponsivenessThresholdInDays',
              'partnerUnsupportedOsVersionBlocked',
              'windowsDeviceBlockedOnMissingPartnerData',
              'windowsEnabled',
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
    .output(MicrosoftGraphMobileThreatDefenseConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementMobileThreatDefenseConnectors: t.procedure
    .input(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .output(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMobileThreatDefenseConnectorsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(
      z.object({
        'mobileThreatDefenseConnector-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'allowPartnerToCollectIOSApplicationMetadata',
              'allowPartnerToCollectIOSPersonalApplicationMetadata',
              'androidDeviceBlockedOnMissingPartnerData',
              'androidEnabled',
              'androidMobileApplicationManagementEnabled',
              'iosDeviceBlockedOnMissingPartnerData',
              'iosEnabled',
              'iosMobileApplicationManagementEnabled',
              'lastHeartbeatDateTime',
              'microsoftDefenderForEndpointAttachEnabled',
              'partnerState',
              'partnerUnresponsivenessThresholdInDays',
              'partnerUnsupportedOsVersionBlocked',
              'windowsDeviceBlockedOnMissingPartnerData',
              'windowsEnabled',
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
    .output(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(z.object({ 'mobileThreatDefenseConnector-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(
      z.object({
        'mobileThreatDefenseConnector-id': z.string(),
        body: MicrosoftGraphMobileThreatDefenseConnectorSchema,
      }),
    )
    .output(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplates: t.procedure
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
              'brandingOptions',
              'brandingOptions desc',
              'defaultLocale',
              'defaultLocale desc',
              'displayName',
              'displayName desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'roleScopeTagIds',
              'roleScopeTagIds desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'brandingOptions',
              'defaultLocale',
              'displayName',
              'lastModifiedDateTime',
              'roleScopeTagIds',
              'localizedNotificationMessages',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'localizedNotificationMessages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphNotificationMessageTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementNotificationMessageTemplates: t.procedure
    .input(MicrosoftGraphNotificationMessageTemplateSchema)
    .output(MicrosoftGraphNotificationMessageTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplatesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(
      z.object({
        'notificationMessageTemplate-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'brandingOptions',
              'defaultLocale',
              'displayName',
              'lastModifiedDateTime',
              'roleScopeTagIds',
              'localizedNotificationMessages',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'localizedNotificationMessages']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphNotificationMessageTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(z.object({ 'notificationMessageTemplate-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(
      z.object({
        'notificationMessageTemplate-id': z.string(),
        body: MicrosoftGraphNotificationMessageTemplateSchema,
      }),
    )
    .output(MicrosoftGraphNotificationMessageTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessages:
    t.procedure
      .input(
        z.object({
          'notificationMessageTemplate-id': z.string(),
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
                'isDefault',
                'isDefault desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'locale',
                'locale desc',
                'messageTemplate',
                'messageTemplate desc',
                'subject',
                'subject desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'isDefault',
                'lastModifiedDateTime',
                'locale',
                'messageTemplate',
                'subject',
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
      .output(MicrosoftGraphLocalizedNotificationMessageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessages:
    t.procedure
      .input(
        z.object({
          'notificationMessageTemplate-id': z.string(),
          body: MicrosoftGraphLocalizedNotificationMessageSchema,
        }),
      )
      .output(MicrosoftGraphLocalizedNotificationMessageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesCount:
    t.procedure
      .input(
        z.object({
          'notificationMessageTemplate-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        z.object({
          'notificationMessageTemplate-id': z.string(),
          'localizedNotificationMessage-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'isDefault',
                'lastModifiedDateTime',
                'locale',
                'messageTemplate',
                'subject',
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
      .output(MicrosoftGraphLocalizedNotificationMessageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        z.object({
          'notificationMessageTemplate-id': z.string(),
          'localizedNotificationMessage-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        z.object({
          'notificationMessageTemplate-id': z.string(),
          'localizedNotificationMessage-id': z.string(),
          body: MicrosoftGraphLocalizedNotificationMessageSchema,
        }),
      )
      .output(MicrosoftGraphLocalizedNotificationMessageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdMicrosoftGraphSendTestMessage:
    t.procedure.input(z.object({ 'notificationMessageTemplate-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRemoteAssistancePartners: t.procedure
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
              'lastConnectionDateTime',
              'lastConnectionDateTime desc',
              'onboardingStatus',
              'onboardingStatus desc',
              'onboardingUrl',
              'onboardingUrl desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'displayName',
              'lastConnectionDateTime',
              'onboardingStatus',
              'onboardingUrl',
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
    .output(MicrosoftGraphRemoteAssistancePartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartners: t.procedure
    .input(MicrosoftGraphRemoteAssistancePartnerSchema)
    .output(MicrosoftGraphRemoteAssistancePartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRemoteAssistancePartnersCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(
      z.object({
        'remoteAssistancePartner-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'displayName',
              'lastConnectionDateTime',
              'onboardingStatus',
              'onboardingUrl',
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
    .output(MicrosoftGraphRemoteAssistancePartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(z.object({ 'remoteAssistancePartner-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(
      z.object({
        'remoteAssistancePartner-id': z.string(),
        body: MicrosoftGraphRemoteAssistancePartnerSchema,
      }),
    )
    .output(MicrosoftGraphRemoteAssistancePartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphBeginOnboarding:
    t.procedure.input(z.object({ 'remoteAssistancePartner-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphDisconnect:
    t.procedure.input(z.object({ 'remoteAssistancePartner-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReports: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.enum(['id', 'exportJobs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'exportJobs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceManagementReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementReports: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementReports: t.procedure
    .input(MicrosoftGraphDeviceManagementReportsSchema)
    .output(MicrosoftGraphDeviceManagementReportsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReportsExportJobs: t.procedure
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
              'expirationDateTime',
              'expirationDateTime desc',
              'filter',
              'filter desc',
              'format',
              'format desc',
              'localizationType',
              'localizationType desc',
              'reportName',
              'reportName desc',
              'requestDateTime',
              'requestDateTime desc',
              'select',
              'select desc',
              'snapshotId',
              'snapshotId desc',
              'status',
              'status desc',
              'url',
              'url desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'expirationDateTime',
              'filter',
              'format',
              'localizationType',
              'reportName',
              'requestDateTime',
              'select',
              'snapshotId',
              'status',
              'url',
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
    .output(MicrosoftGraphDeviceManagementExportJobCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsExportJobs: t.procedure
    .input(MicrosoftGraphDeviceManagementExportJobSchema)
    .output(MicrosoftGraphDeviceManagementExportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReportsExportJobsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(
      z.object({
        'deviceManagementExportJob-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'expirationDateTime',
              'filter',
              'format',
              'localizationType',
              'reportName',
              'requestDateTime',
              'select',
              'snapshotId',
              'status',
              'url',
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
    .output(MicrosoftGraphDeviceManagementExportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(z.object({ 'deviceManagementExportJob-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(
      z.object({
        'deviceManagementExportJob-id': z.string(),
        body: MicrosoftGraphDeviceManagementExportJobSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementExportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCachedReport: t.procedure
    .input(
      z.object({
        groupBy: z.array(z.string().nullable()).exactOptional(),
        id: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCompliancePolicyNonComplianceReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCompliancePolicyNonComplianceSummaryReport:
    t.procedure
      .input(
        z.object({
          filter: z.string().nullable().exactOptional(),
          groupBy: z.array(z.string().nullable()).exactOptional(),
          name: z.string().nullable().exactOptional(),
          orderBy: z.array(z.string().nullable()).exactOptional(),
          search: z.string().nullable().exactOptional(),
          select: z.array(z.string().nullable()).exactOptional(),
          sessionId: z.string().nullable().exactOptional(),
          skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
          top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementReportsMicrosoftGraphGetComplianceSettingNonComplianceReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetConfigurationPolicyNonComplianceReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetConfigurationPolicyNonComplianceSummaryReport:
    t.procedure
      .input(
        z.object({
          filter: z.string().nullable().exactOptional(),
          groupBy: z.array(z.string().nullable()).exactOptional(),
          name: z.string().nullable().exactOptional(),
          orderBy: z.array(z.string().nullable()).exactOptional(),
          search: z.string().nullable().exactOptional(),
          select: z.array(z.string().nullable()).exactOptional(),
          sessionId: z.string().nullable().exactOptional(),
          skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
          top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementReportsMicrosoftGraphGetConfigurationSettingNonComplianceReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetDeviceManagementIntentPerSettingContributingProfiles:
    t.procedure
      .input(
        z.object({
          filter: z.string().nullable().exactOptional(),
          groupBy: z.array(z.string().nullable()).exactOptional(),
          name: z.string().nullable().exactOptional(),
          orderBy: z.array(z.string().nullable()).exactOptional(),
          search: z.string().nullable().exactOptional(),
          select: z.array(z.string().nullable()).exactOptional(),
          sessionId: z.string().nullable().exactOptional(),
          skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
          top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementReportsMicrosoftGraphGetDeviceManagementIntentSettingsReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetDeviceNonComplianceReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetDevicesWithoutCompliancePolicyReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetHistoricalReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetNoncompliantDevicesAndSettingsReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceMetadata: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceSummaryReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetReportFilters: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetSettingNonComplianceReport: t.procedure
    .input(
      z.object({
        filter: z.string().nullable().exactOptional(),
        groupBy: z.array(z.string().nullable()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        orderBy: z.array(z.string().nullable()).exactOptional(),
        search: z.string().nullable().exactOptional(),
        select: z.array(z.string().nullable()).exactOptional(),
        sessionId: z.string().nullable().exactOptional(),
        skip: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
        top: z.int32().min(-2147483648).max(2147483647).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementResourceOperations: t.procedure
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
              'actionName',
              'actionName desc',
              'description',
              'description desc',
              'resourceName',
              'resourceName desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'actionName', 'description', 'resourceName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphResourceOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementResourceOperations: t.procedure
    .input(MicrosoftGraphResourceOperationSchema)
    .output(MicrosoftGraphResourceOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementResourceOperationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(
      z.object({
        'resourceOperation-id': z.string(),
        $select: z
          .array(z.enum(['id', 'actionName', 'description', 'resourceName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphResourceOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(z.object({ 'resourceOperation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(
      z.object({ 'resourceOperation-id': z.string(), body: MicrosoftGraphResourceOperationSchema }),
    )
    .output(MicrosoftGraphResourceOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignments: t.procedure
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'resourceScopes',
              'resourceScopes desc',
              'members',
              'members desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'resourceScopes',
              'members',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleAssignments: t.procedure
    .input(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignmentsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(
      z.object({
        'deviceAndAppManagementRoleAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'resourceScopes',
              'members',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(z.object({ 'deviceAndAppManagementRoleAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(
      z.object({
        'deviceAndAppManagementRoleAssignment-id': z.string(),
        body: MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitions: t.procedure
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'isBuiltIn',
              'isBuiltIn desc',
              'rolePermissions',
              'rolePermissions desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'isBuiltIn',
              'rolePermissions',
              'roleAssignments',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'roleAssignments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRoleDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleDefinitions: t.procedure
    .input(MicrosoftGraphRoleDefinitionSchema)
    .output(MicrosoftGraphRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(
      z.object({
        'roleDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'isBuiltIn',
              'rolePermissions',
              'roleAssignments',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'roleAssignments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(z.object({ 'roleDefinition-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(z.object({ 'roleDefinition-id': z.string(), body: MicrosoftGraphRoleDefinitionSchema }))
    .output(MicrosoftGraphRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments: t.procedure
    .input(
      z.object({
        'roleDefinition-id': z.string(),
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'resourceScopes',
              'resourceScopes desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'description', 'displayName', 'resourceScopes', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments: t.procedure
    .input(z.object({ 'roleDefinition-id': z.string(), body: MicrosoftGraphRoleAssignmentSchema }))
    .output(MicrosoftGraphRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsCount: t.procedure
    .input(
      z.object({
        'roleDefinition-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(
      z.object({
        'roleDefinition-id': z.string(),
        'roleAssignment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'description', 'displayName', 'resourceScopes', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(z.object({ 'roleDefinition-id': z.string(), 'roleAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(
      z.object({
        'roleDefinition-id': z.string(),
        'roleAssignment-id': z.string(),
        body: MicrosoftGraphRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentIdRoleDefinition:
    t.procedure
      .input(
        z.object({
          'roleDefinition-id': z.string(),
          'roleAssignment-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'rolePermissions',
                'roleAssignments',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'roleAssignments']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementSoftwareUpdateStatusSummary: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'compliantDeviceCount',
              'compliantUserCount',
              'conflictDeviceCount',
              'conflictUserCount',
              'displayName',
              'errorDeviceCount',
              'errorUserCount',
              'nonCompliantDeviceCount',
              'nonCompliantUserCount',
              'notApplicableDeviceCount',
              'notApplicableUserCount',
              'remediatedDeviceCount',
              'remediatedUserCount',
              'unknownDeviceCount',
              'unknownUserCount',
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
    .output(MicrosoftGraphSoftwareUpdateStatusSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartners: t.procedure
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
              'appAuthorized',
              'appAuthorized desc',
              'displayName',
              'displayName desc',
              'enabled',
              'enabled desc',
              'lastConnectionDateTime',
              'lastConnectionDateTime desc',
              'url',
              'url desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appAuthorized',
              'displayName',
              'enabled',
              'lastConnectionDateTime',
              'url',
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
    .output(MicrosoftGraphTelecomExpenseManagementPartnerCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTelecomExpenseManagementPartners: t.procedure
    .input(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
    .output(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartnersCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId: t.procedure
    .input(
      z.object({
        'telecomExpenseManagementPartner-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'appAuthorized',
              'displayName',
              'enabled',
              'lastConnectionDateTime',
              'url',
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
    .output(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId:
    t.procedure
      .input(z.object({ 'telecomExpenseManagementPartner-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId:
    t.procedure
      .input(
        z.object({
          'telecomExpenseManagementPartner-id': z.string(),
          body: MicrosoftGraphTelecomExpenseManagementPartnerSchema,
        }),
      )
      .output(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditions: t.procedure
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
              'acceptanceStatement',
              'acceptanceStatement desc',
              'bodyText',
              'bodyText desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'title',
              'title desc',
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
              'acceptanceStatement',
              'bodyText',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'title',
              'version',
              'acceptanceStatuses',
              'assignments',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'acceptanceStatuses', 'assignments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditions: t.procedure
    .input(MicrosoftGraphTermsAndConditionsSchema)
    .output(MicrosoftGraphTermsAndConditionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(
      z.object({
        'termsAndConditions-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'acceptanceStatement',
              'bodyText',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'title',
              'version',
              'acceptanceStatuses',
              'assignments',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'acceptanceStatuses', 'assignments']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(z.object({ 'termsAndConditions-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(
      z.object({
        'termsAndConditions-id': z.string(),
        body: MicrosoftGraphTermsAndConditionsSchema,
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses: t.procedure
    .input(
      z.object({
        'termsAndConditions-id': z.string(),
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
              'acceptedDateTime',
              'acceptedDateTime desc',
              'acceptedVersion',
              'acceptedVersion desc',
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
              'acceptedDateTime',
              'acceptedVersion',
              'userDisplayName',
              'userPrincipalName',
              'termsAndConditions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'termsAndConditions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses: t.procedure
    .input(
      z.object({
        'termsAndConditions-id': z.string(),
        body: MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema,
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesCount: t.procedure
    .input(
      z.object({
        'termsAndConditions-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        z.object({
          'termsAndConditions-id': z.string(),
          'termsAndConditionsAcceptanceStatus-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'acceptedDateTime',
                'acceptedVersion',
                'userDisplayName',
                'userPrincipalName',
                'termsAndConditions',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'termsAndConditions']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        z.object({
          'termsAndConditions-id': z.string(),
          'termsAndConditionsAcceptanceStatus-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        z.object({
          'termsAndConditions-id': z.string(),
          'termsAndConditionsAcceptanceStatus-id': z.string(),
          body: MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema,
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusIdTermsAndConditions:
    t.procedure
      .input(
        z.object({
          'termsAndConditions-id': z.string(),
          'termsAndConditionsAcceptanceStatus-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'acceptanceStatement',
                'bodyText',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'title',
                'version',
                'acceptanceStatuses',
                'assignments',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'acceptanceStatuses', 'assignments']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments: t.procedure
    .input(
      z.object({
        'termsAndConditions-id': z.string(),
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
    .output(MicrosoftGraphTermsAndConditionsAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments: t.procedure
    .input(
      z.object({
        'termsAndConditions-id': z.string(),
        body: MicrosoftGraphTermsAndConditionsAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsCount: t.procedure
    .input(
      z.object({
        'termsAndConditions-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        z.object({
          'termsAndConditions-id': z.string(),
          'termsAndConditionsAssignment-id': z.string(),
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
      .output(MicrosoftGraphTermsAndConditionsAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        z.object({
          'termsAndConditions-id': z.string(),
          'termsAndConditionsAssignment-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        z.object({
          'termsAndConditions-id': z.string(),
          'termsAndConditionsAssignment-id': z.string(),
          body: MicrosoftGraphTermsAndConditionsAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTroubleshootingEvents: t.procedure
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
              'correlationId',
              'correlationId desc',
              'eventDateTime',
              'eventDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'correlationId', 'eventDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTroubleshootingEvents: t.procedure
    .input(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTroubleshootingEventsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(
      z.object({
        'deviceManagementTroubleshootingEvent-id': z.string(),
        $select: z
          .array(z.enum(['id', 'correlationId', 'eventDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(z.object({ 'deviceManagementTroubleshootingEvent-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(
      z.object({
        'deviceManagementTroubleshootingEvent-id': z.string(),
        body: MicrosoftGraphDeviceManagementTroubleshootingEventSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentities: t.procedure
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
              'addressableUserName',
              'addressableUserName desc',
              'azureActiveDirectoryDeviceId',
              'azureActiveDirectoryDeviceId desc',
              'displayName',
              'displayName desc',
              'enrollmentState',
              'enrollmentState desc',
              'groupTag',
              'groupTag desc',
              'lastContactedDateTime',
              'lastContactedDateTime desc',
              'managedDeviceId',
              'managedDeviceId desc',
              'manufacturer',
              'manufacturer desc',
              'model',
              'model desc',
              'productKey',
              'productKey desc',
              'purchaseOrderIdentifier',
              'purchaseOrderIdentifier desc',
              'resourceName',
              'resourceName desc',
              'serialNumber',
              'serialNumber desc',
              'skuNumber',
              'skuNumber desc',
              'systemFamily',
              'systemFamily desc',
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
              'addressableUserName',
              'azureActiveDirectoryDeviceId',
              'displayName',
              'enrollmentState',
              'groupTag',
              'lastContactedDateTime',
              'managedDeviceId',
              'manufacturer',
              'model',
              'productKey',
              'purchaseOrderIdentifier',
              'resourceName',
              'serialNumber',
              'skuNumber',
              'systemFamily',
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
    .output(MicrosoftGraphWindowsAutopilotDeviceIdentityCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsAutopilotDeviceIdentities: t.procedure
    .input(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
    .output(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentitiesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId: t.procedure
    .input(
      z.object({
        'windowsAutopilotDeviceIdentity-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'addressableUserName',
              'azureActiveDirectoryDeviceId',
              'displayName',
              'enrollmentState',
              'groupTag',
              'lastContactedDateTime',
              'managedDeviceId',
              'manufacturer',
              'model',
              'productKey',
              'purchaseOrderIdentifier',
              'resourceName',
              'serialNumber',
              'skuNumber',
              'systemFamily',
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
    .output(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(z.object({ 'windowsAutopilotDeviceIdentity-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId: t.procedure
    .input(
      z.object({
        'windowsAutopilotDeviceIdentity-id': z.string(),
        body: MicrosoftGraphWindowsAutopilotDeviceIdentitySchema,
      }),
    )
    .output(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphAssignUserToDevice:
    t.procedure
      .input(
        z.object({
          'windowsAutopilotDeviceIdentity-id': z.string(),
          addressableUserName: z.string().nullable().exactOptional(),
          userPrincipalName: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUnassignUserFromDevice:
    t.procedure
      .input(z.object({ 'windowsAutopilotDeviceIdentity-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUpdateDeviceProperties:
    t.procedure
      .input(
        z.object({
          'windowsAutopilotDeviceIdentity-id': z.string(),
          addressableUserName: z.string().nullable().exactOptional(),
          displayName: z.string().nullable().exactOptional(),
          groupTag: z.string().nullable().exactOptional(),
          userPrincipalName: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummaries: t.procedure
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
              'applicationName',
              'applicationName desc',
              'applicationType',
              'applicationType desc',
              'deviceCount',
              'deviceCount desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'applicationName', 'applicationType', 'deviceCount']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummaryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsInformationProtectionAppLearningSummaries: t.procedure
    .input(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
    .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummariesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(
        z.object({
          'windowsInformationProtectionAppLearningSummary-id': z.string(),
          $select: z
            .array(z.enum(['id', 'applicationName', 'applicationType', 'deviceCount']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(z.object({ 'windowsInformationProtectionAppLearningSummary-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(
        z.object({
          'windowsInformationProtectionAppLearningSummary-id': z.string(),
          body: MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema,
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummaries: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'deviceCount', 'deviceCount desc', 'url', 'url desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'deviceCount', 'url']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      MicrosoftGraphWindowsInformationProtectionNetworkLearningSummaryCollectionResponseSchema,
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsInformationProtectionNetworkLearningSummaries: t.procedure
    .input(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
    .output(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummariesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(
        z.object({
          'windowsInformationProtectionNetworkLearningSummary-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deviceCount', 'url']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(z.object({ 'windowsInformationProtectionNetworkLearningSummary-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(
        z.object({
          'windowsInformationProtectionNetworkLearningSummary-id': z.string(),
          body: MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
