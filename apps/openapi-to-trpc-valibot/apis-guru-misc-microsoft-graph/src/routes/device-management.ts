import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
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
    t.procedure.output(v.partial(v.object({ value: v.nullable(v.string()) }))).query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEvents: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEventsMicrosoftGraphGetAuditActivityTypesCategoryCategory: t.procedure
    .input(
      v.object({
        category: v.nullable(v.string()),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
      }),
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
  getDeviceManagementAuditEventsMicrosoftGraphGetAuditCategories: t.procedure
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
  getDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(
      v.object({
        'auditEvent-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphAuditEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(v.object({ 'auditEvent-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(v.object({ 'auditEvent-id': v.string(), body: MicrosoftGraphAuditEventSchema }))
    .output(MicrosoftGraphAuditEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartners: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(
      v.object({
        'complianceManagementPartner-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphComplianceManagementPartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(v.object({ 'complianceManagementPartner-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(
      v.object({
        'complianceManagementPartner-id': v.string(),
        body: MicrosoftGraphComplianceManagementPartnerSchema,
      }),
    )
    .output(MicrosoftGraphComplianceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementConditionalAccessSettings: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'enabled',
                'excludedGroups',
                'includedGroups',
                'overrideDefaultRule',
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'deviceCount',
                'displayName',
                'platform',
                'publisher',
                'sizeInByte',
                'version',
                'managedDevices',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'managedDevices'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(
      v.object({
        'detectedApp-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'deviceCount',
                'displayName',
                'platform',
                'publisher',
                'sizeInByte',
                'version',
                'managedDevices',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'managedDevices'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDetectedAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(v.object({ 'detectedApp-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(v.object({ 'detectedApp-id': v.string(), body: MicrosoftGraphDetectedAppSchema }))
    .output(MicrosoftGraphDetectedAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevices: t.procedure
    .input(
      v.object({
        'detectedApp-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'deviceCompliancePolicyStates',
                'deviceConfigurationStates',
                'deviceCategory',
                'users',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedDeviceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesCount: t.procedure
    .input(
      v.object({
        'detectedApp-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesManagedDeviceId: t.procedure
    .input(
      v.object({
        'detectedApp-id': v.string(),
        'managedDevice-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'deviceCompliancePolicyStates',
                'deviceConfigurationStates',
                'deviceCategory',
                'users',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategories: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'description', 'displayName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(
      v.object({
        'deviceCategory-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'description', 'displayName'])),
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
    .output(MicrosoftGraphDeviceCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(v.object({ 'deviceCategory-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(v.object({ 'deviceCategory-id': v.string(), body: MicrosoftGraphDeviceCategorySchema }))
    .output(MicrosoftGraphDeviceCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicies: t.procedure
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
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'scheduledActionsForRule',
                'userStatuses',
                'userStatusOverview',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'scheduledActionsForRule',
                'userStatuses',
                'userStatusOverview',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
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
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'scheduledActionsForRule',
                'userStatuses',
                'userStatusOverview',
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
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'scheduledActionsForRule',
                'userStatuses',
                'userStatusOverview',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        body: MicrosoftGraphDeviceCompliancePolicySchema,
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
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
    .output(MicrosoftGraphDeviceCompliancePolicyAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        body: MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsCount: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceCompliancePolicyAssignment-id': v.string(),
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
      .output(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceCompliancePolicyAssignment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceCompliancePolicyAssignment-id': v.string(),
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
        v.object({
          'deviceCompliancePolicy-id': v.string(),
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
      .output(MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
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
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'settingStateDeviceSummary-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'settingStateDeviceSummary-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'settingStateDeviceSummary-id': v.string(),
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
        v.object({
          'deviceCompliancePolicy-id': v.string(),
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
      .output(MicrosoftGraphDeviceComplianceDeviceOverviewSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure.input(v.object({ 'deviceCompliancePolicy-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          body: MicrosoftGraphDeviceComplianceDeviceOverviewSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceDeviceOverviewSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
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
    .output(MicrosoftGraphDeviceComplianceDeviceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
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
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceDeviceStatus-id': v.string(),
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
      .output(MicrosoftGraphDeviceComplianceDeviceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceDeviceStatus-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceDeviceStatus-id': v.string(),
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
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          assignments: v.optional(
            v.array(
              v.union([
                MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
                v.nullable(v.object({})),
              ]),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdMicrosoftGraphScheduleActionsForRules:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          deviceComplianceScheduledActionForRules: v.optional(
            v.array(
              v.union([
                MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
                v.nullable(v.object({})),
              ]),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $orderby: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'id desc', 'ruleName', 'ruleName desc'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'ruleName', 'scheduledActionConfigurations'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'scheduledActionConfigurations'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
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
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceScheduledActionForRule-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'ruleName', 'scheduledActionConfigurations'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'scheduledActionConfigurations'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceScheduledActionForRule-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceScheduledActionForRule-id': v.string(),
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
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceScheduledActionForRule-id': v.string(),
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
                  'actionType',
                  'actionType desc',
                  'gracePeriodHours',
                  'gracePeriodHours desc',
                  'notificationMessageCCList',
                  'notificationMessageCCList desc',
                  'notificationTemplateId',
                  'notificationTemplateId desc',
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
                  'actionType',
                  'gracePeriodHours',
                  'notificationMessageCCList',
                  'notificationTemplateId',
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
      .output(MicrosoftGraphDeviceComplianceActionItemCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurations:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceScheduledActionForRule-id': v.string(),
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
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceScheduledActionForRule-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceScheduledActionForRule-id': v.string(),
          'deviceComplianceActionItem-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'actionType',
                  'gracePeriodHours',
                  'notificationMessageCCList',
                  'notificationTemplateId',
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
      .output(MicrosoftGraphDeviceComplianceActionItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceScheduledActionForRule-id': v.string(),
          'deviceComplianceActionItem-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceScheduledActionForRule-id': v.string(),
          'deviceComplianceActionItem-id': v.string(),
          body: MicrosoftGraphDeviceComplianceActionItemSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceActionItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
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
    .output(MicrosoftGraphDeviceComplianceUserOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview:
    t.procedure.input(v.object({ 'deviceCompliancePolicy-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          body: MicrosoftGraphDeviceComplianceUserOverviewSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceUserOverviewSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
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
    .output(MicrosoftGraphDeviceComplianceUserStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        body: MicrosoftGraphDeviceComplianceUserStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceComplianceUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesCount: t.procedure
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceUserStatus-id': v.string(),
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
      .output(MicrosoftGraphDeviceComplianceUserStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceUserStatus-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicy-id': v.string(),
          'deviceComplianceUserStatus-id': v.string(),
          body: MicrosoftGraphDeviceComplianceUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'deviceComplianceSettingStates'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicySettingStateSummary-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'deviceComplianceSettingStates'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(v.object({ 'deviceCompliancePolicySettingStateSummary-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicySettingStateSummary-id': v.string(),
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
        v.object({
          'deviceCompliancePolicySettingStateSummary-id': v.string(),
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
      .output(MicrosoftGraphDeviceComplianceSettingStateCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStates:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicySettingStateSummary-id': v.string(),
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
        v.object({
          'deviceCompliancePolicySettingStateSummary-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicySettingStateSummary-id': v.string(),
          'deviceComplianceSettingState-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
      .output(MicrosoftGraphDeviceComplianceSettingStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicySettingStateSummary-id': v.string(),
          'deviceComplianceSettingState-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        v.object({
          'deviceCompliancePolicySettingStateSummary-id': v.string(),
          'deviceComplianceSettingState-id': v.string(),
          body: MicrosoftGraphDeviceComplianceSettingStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceComplianceSettingStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'compliantDeviceCount',
                'conflictDeviceCount',
                'errorDeviceCount',
                'nonCompliantDeviceCount',
                'notApplicableDeviceCount',
                'remediatedDeviceCount',
                'unknownDeviceCount',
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
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'userStatuses',
                'userStatusOverview',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'userStatuses',
                'userStatusOverview',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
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
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'userStatuses',
                'userStatusOverview',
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
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'userStatuses',
                'userStatusOverview',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(v.object({ 'deviceConfiguration-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        body: MicrosoftGraphDeviceConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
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
    .output(MicrosoftGraphDeviceConfigurationAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        body: MicrosoftGraphDeviceConfigurationAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsCount: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'deviceConfigurationAssignment-id': v.string(),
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
      .output(MicrosoftGraphDeviceConfigurationAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'deviceConfigurationAssignment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'deviceConfigurationAssignment-id': v.string(),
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
        v.object({
          'deviceConfiguration-id': v.string(),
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
      .output(MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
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
        v.object({
          'deviceConfiguration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'settingStateDeviceSummary-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'settingStateDeviceSummary-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'settingStateDeviceSummary-id': v.string(),
          body: MicrosoftGraphSettingStateDeviceSummarySchema,
        }),
      )
      .output(MicrosoftGraphSettingStateDeviceSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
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
    .output(MicrosoftGraphDeviceConfigurationDeviceOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(v.object({ 'deviceConfiguration-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        body: MicrosoftGraphDeviceConfigurationDeviceOverviewSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationDeviceOverviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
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
    .output(MicrosoftGraphDeviceConfigurationDeviceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        body: MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesCount: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'deviceConfigurationDeviceStatus-id': v.string(),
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
      .output(MicrosoftGraphDeviceConfigurationDeviceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'deviceConfigurationDeviceStatus-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'deviceConfigurationDeviceStatus-id': v.string(),
          body: MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationDeviceStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphAssign: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        assignments: v.optional(
          v.array(
            v.union([MicrosoftGraphDeviceConfigurationAssignmentSchema, v.nullable(v.object({}))]),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([
                MicrosoftGraphDeviceConfigurationAssignmentSchema,
                v.nullable(v.object({})),
              ]),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphGetOmaSettingPlainTextValueSecretReferenceValueIdSecretReferenceValueId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          secretReferenceValueId: v.nullable(v.string()),
        }),
      )
      .output(v.partial(v.object({ value: v.nullable(v.string()) })))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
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
    .output(MicrosoftGraphDeviceConfigurationUserOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(v.object({ 'deviceConfiguration-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        body: MicrosoftGraphDeviceConfigurationUserOverviewSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationUserOverviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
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
    .output(MicrosoftGraphDeviceConfigurationUserStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        body: MicrosoftGraphDeviceConfigurationUserStatusSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationUserStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesCount: t.procedure
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'deviceConfigurationUserStatus-id': v.string(),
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
      .output(MicrosoftGraphDeviceConfigurationUserStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'deviceConfigurationUserStatus-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        v.object({
          'deviceConfiguration-id': v.string(),
          'deviceConfigurationUserStatus-id': v.string(),
          body: MicrosoftGraphDeviceConfigurationUserStatusSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationUserStatusSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurations: t.procedure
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
                'priority',
                'priority desc',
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
                'priority',
                'version',
                'assignments',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'assignments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(
      v.object({
        'deviceEnrollmentConfiguration-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'priority',
                'version',
                'assignments',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'assignments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(v.object({ 'deviceEnrollmentConfiguration-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(
      v.object({
        'deviceEnrollmentConfiguration-id': v.string(),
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
        v.object({
          'deviceEnrollmentConfiguration-id': v.string(),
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
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignments:
    t.procedure
      .input(
        v.object({
          'deviceEnrollmentConfiguration-id': v.string(),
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
        v.object({
          'deviceEnrollmentConfiguration-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        v.object({
          'deviceEnrollmentConfiguration-id': v.string(),
          'enrollmentConfigurationAssignment-id': v.string(),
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
      .output(MicrosoftGraphEnrollmentConfigurationAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        v.object({
          'deviceEnrollmentConfiguration-id': v.string(),
          'enrollmentConfigurationAssignment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        v.object({
          'deviceEnrollmentConfiguration-id': v.string(),
          'enrollmentConfigurationAssignment-id': v.string(),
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
        v.object({
          'deviceEnrollmentConfiguration-id': v.string(),
          enrollmentConfigurationAssignments: v.optional(
            v.array(
              v.union([
                MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
                v.nullable(v.object({})),
              ]),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdMicrosoftGraphSetPriority:
    t.procedure
      .input(
        v.object({
          'deviceEnrollmentConfiguration-id': v.string(),
          priority: v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceManagementPartners: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(
      v.object({
        'deviceManagementPartner-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphDeviceManagementPartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(v.object({ 'deviceManagementPartner-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(
      v.object({
        'deviceManagementPartner-id': v.string(),
        body: MicrosoftGraphDeviceManagementPartnerSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementPartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceManagementPartnersDeviceManagementPartnerIdMicrosoftGraphTerminate:
    t.procedure.input(v.object({ 'deviceManagementPartner-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementExchangeConnectors: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(
      v.object({
        'deviceManagementExchangeConnector-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(v.object({ 'deviceManagementExchangeConnector-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(
      v.object({
        'deviceManagementExchangeConnector-id': v.string(),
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
        v.object({
          'deviceManagementExchangeConnector-id': v.string(),
          syncType: v.optional(MicrosoftGraphDeviceManagementExchangeConnectorSyncTypeSchema),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentities: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'assignedUserPrincipalName',
                'groupTag',
                'hardwareIdentifier',
                'importId',
                'productKey',
                'serialNumber',
                'state',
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementImportedWindowsAutopilotDeviceIdentitiesMicrosoftGraphImport: t.procedure
    .input(
      v.partial(
        v.object({
          importedWindowsAutopilotDeviceIdentities: v.array(
            v.union([
              MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
              v.nullable(v.object({})),
            ]),
          ),
        }),
      ),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(
              v.union([
                MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
                v.nullable(v.object({})),
              ]),
            ),
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        v.object({
          'importedWindowsAutopilotDeviceIdentity-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'assignedUserPrincipalName',
                  'groupTag',
                  'hardwareIdentifier',
                  'importId',
                  'productKey',
                  'serialNumber',
                  'state',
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
      .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(v.object({ 'importedWindowsAutopilotDeviceIdentity-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        v.object({
          'importedWindowsAutopilotDeviceIdentity-id': v.string(),
          body: MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
        }),
      )
      .output(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementIosUpdateStatuses: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(
      v.object({
        'iosUpdateDeviceStatus-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(v.object({ 'iosUpdateDeviceStatus-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(
      v.object({
        'iosUpdateDeviceStatus-id': v.string(),
        body: MicrosoftGraphIosUpdateDeviceStatusSchema,
      }),
    )
    .output(MicrosoftGraphIosUpdateDeviceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDeviceOverview: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'deviceExchangeAccessStateSummary',
                'deviceOperatingSystemSummary',
                'dualEnrolledDeviceCount',
                'enrolledDeviceCount',
                'mdmEnrolledCount',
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
    .output(MicrosoftGraphManagedDeviceOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevices: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'deviceCompliancePolicyStates',
                'deviceConfigurationStates',
                'deviceCategory',
                'users',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'deviceCompliancePolicyStates',
                'deviceConfigurationStates',
                'deviceCategory',
                'users',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphManagedDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(v.object({ 'managedDevice-id': v.string(), body: MicrosoftGraphManagedDeviceSchema }))
    .output(MicrosoftGraphManagedDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'description', 'displayName'])),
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
    .output(MicrosoftGraphDeviceCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(v.object({ 'managedDevice-id': v.string(), body: MicrosoftGraphDeviceCategorySchema }))
    .output(MicrosoftGraphDeviceCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'platformType',
                'settingCount',
                'settingStates',
                'state',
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
    .output(MicrosoftGraphDeviceCompliancePolicyStateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
        body: MicrosoftGraphDeviceCompliancePolicyStateSchema,
      }),
    )
    .output(MicrosoftGraphDeviceCompliancePolicyStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesCount: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        v.object({
          'managedDevice-id': v.string(),
          'deviceCompliancePolicyState-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'displayName',
                  'platformType',
                  'settingCount',
                  'settingStates',
                  'state',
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
      .output(MicrosoftGraphDeviceCompliancePolicyStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        v.object({ 'managedDevice-id': v.string(), 'deviceCompliancePolicyState-id': v.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        v.object({
          'managedDevice-id': v.string(),
          'deviceCompliancePolicyState-id': v.string(),
          body: MicrosoftGraphDeviceCompliancePolicyStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceCompliancePolicyStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'platformType',
                'settingCount',
                'settingStates',
                'state',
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
    .output(MicrosoftGraphDeviceConfigurationStateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
        body: MicrosoftGraphDeviceConfigurationStateSchema,
      }),
    )
    .output(MicrosoftGraphDeviceConfigurationStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesCount: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        v.object({
          'managedDevice-id': v.string(),
          'deviceConfigurationState-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'displayName',
                  'platformType',
                  'settingCount',
                  'settingStates',
                  'state',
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
      .output(MicrosoftGraphDeviceConfigurationStateSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        v.object({ 'managedDevice-id': v.string(), 'deviceConfigurationState-id': v.string() }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        v.object({
          'managedDevice-id': v.string(),
          'deviceConfigurationState-id': v.string(),
          body: MicrosoftGraphDeviceConfigurationStateSchema,
        }),
      )
      .output(MicrosoftGraphDeviceConfigurationStateSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphBypassActivationLock: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphCleanWindowsDevice: t.procedure
    .input(
      v.object({ 'managedDevice-id': v.string(), keepUserData: v.optional(v.boolean(), false) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDeleteUserFromSharedAppleDevice:
    t.procedure
      .input(
        v.object({
          'managedDevice-id': v.string(),
          userPrincipalName: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDisableLostMode: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLocateDevice: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLogoutSharedAppleDeviceActiveUser:
    t.procedure.input(v.object({ 'managedDevice-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRebootNow: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRecoverPasscode: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRemoteLock: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRequestRemoteAssistance:
    t.procedure.input(v.object({ 'managedDevice-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphResetPasscode: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRetire: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphShutDown: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphSyncDevice: t.procedure
    .input(v.object({ 'managedDevice-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphUpdateWindowsDeviceAccount:
    t.procedure
      .input(
        v.object({
          'managedDevice-id': v.string(),
          updateWindowsDeviceAccountActionParameter: v.optional(
            v.union([
              MicrosoftGraphUpdateWindowsDeviceAccountActionParameterSchema,
              v.nullable(v.object({})),
            ]),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderScan: t.procedure
    .input(v.object({ 'managedDevice-id': v.string(), quickScan: v.optional(v.boolean(), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderUpdateSignatures:
    t.procedure.input(v.object({ 'managedDevice-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWipe: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
        keepEnrollmentData: v.optional(v.nullable(v.boolean()), false),
        keepUserData: v.optional(v.nullable(v.boolean()), false),
        macOsUnlockCode: v.optional(v.nullable(v.string())),
        persistEsimDataPlan: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdUsers: t.procedure
    .input(
      v.object({
        'managedDevice-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMicrosoftGraphGetEffectivePermissionsScopeScope: t.procedure
    .input(
      v.object({
        scope: v.nullable(v.string()),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
      }),
    )
    .output(
      v.intersect([
        BaseCollectionPaginationCountResponseSchema,
        v.partial(
          v.object({
            value: v.array(v.union([MicrosoftGraphRolePermissionSchema, v.nullable(v.object({}))])),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMicrosoftGraphVerifyWindowsEnrollmentAutoDiscoveryDomainNameDomainName:
    t.procedure
      .input(v.object({ domainName: v.nullable(v.string()) }))
      .output(v.object({ value: v.optional(v.boolean(), false) }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementMobileThreatDefenseConnectors: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(
      v.object({
        'mobileThreatDefenseConnector-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(v.object({ 'mobileThreatDefenseConnector-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(
      v.object({
        'mobileThreatDefenseConnector-id': v.string(),
        body: MicrosoftGraphMobileThreatDefenseConnectorSchema,
      }),
    )
    .output(MicrosoftGraphMobileThreatDefenseConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplates: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'brandingOptions',
                'defaultLocale',
                'displayName',
                'lastModifiedDateTime',
                'roleScopeTagIds',
                'localizedNotificationMessages',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'localizedNotificationMessages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(
      v.object({
        'notificationMessageTemplate-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'brandingOptions',
                'defaultLocale',
                'displayName',
                'lastModifiedDateTime',
                'roleScopeTagIds',
                'localizedNotificationMessages',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'localizedNotificationMessages'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphNotificationMessageTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(v.object({ 'notificationMessageTemplate-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(
      v.object({
        'notificationMessageTemplate-id': v.string(),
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
        v.object({
          'notificationMessageTemplate-id': v.string(),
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'isDefault',
                  'lastModifiedDateTime',
                  'locale',
                  'messageTemplate',
                  'subject',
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
      .output(MicrosoftGraphLocalizedNotificationMessageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessages:
    t.procedure
      .input(
        v.object({
          'notificationMessageTemplate-id': v.string(),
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
        v.object({
          'notificationMessageTemplate-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        v.object({
          'notificationMessageTemplate-id': v.string(),
          'localizedNotificationMessage-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'isDefault',
                  'lastModifiedDateTime',
                  'locale',
                  'messageTemplate',
                  'subject',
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
      .output(MicrosoftGraphLocalizedNotificationMessageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        v.object({
          'notificationMessageTemplate-id': v.string(),
          'localizedNotificationMessage-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        v.object({
          'notificationMessageTemplate-id': v.string(),
          'localizedNotificationMessage-id': v.string(),
          body: MicrosoftGraphLocalizedNotificationMessageSchema,
        }),
      )
      .output(MicrosoftGraphLocalizedNotificationMessageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdMicrosoftGraphSendTestMessage:
    t.procedure.input(v.object({ 'notificationMessageTemplate-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRemoteAssistancePartners: t.procedure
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
                'lastConnectionDateTime',
                'lastConnectionDateTime desc',
                'onboardingStatus',
                'onboardingStatus desc',
                'onboardingUrl',
                'onboardingUrl desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'lastConnectionDateTime',
                'onboardingStatus',
                'onboardingUrl',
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(
      v.object({
        'remoteAssistancePartner-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'lastConnectionDateTime',
                'onboardingStatus',
                'onboardingUrl',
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
    .output(MicrosoftGraphRemoteAssistancePartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(v.object({ 'remoteAssistancePartner-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(
      v.object({
        'remoteAssistancePartner-id': v.string(),
        body: MicrosoftGraphRemoteAssistancePartnerSchema,
      }),
    )
    .output(MicrosoftGraphRemoteAssistancePartnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphBeginOnboarding:
    t.procedure.input(v.object({ 'remoteAssistancePartner-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphDisconnect:
    t.procedure.input(v.object({ 'remoteAssistancePartner-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReports: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'exportJobs'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'exportJobs'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(
      v.object({
        'deviceManagementExportJob-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphDeviceManagementExportJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(v.object({ 'deviceManagementExportJob-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(
      v.object({
        'deviceManagementExportJob-id': v.string(),
        body: MicrosoftGraphDeviceManagementExportJobSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementExportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCachedReport: t.procedure
    .input(
      v.partial(
        v.object({
          groupBy: v.array(v.nullable(v.string())),
          id: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCompliancePolicyNonComplianceReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCompliancePolicyNonComplianceSummaryReport:
    t.procedure
      .input(
        v.partial(
          v.object({
            filter: v.nullable(v.string()),
            groupBy: v.array(v.nullable(v.string())),
            name: v.nullable(v.string()),
            orderBy: v.array(v.nullable(v.string())),
            search: v.nullable(v.string()),
            select: v.array(v.nullable(v.string())),
            sessionId: v.nullable(v.string()),
            skip: v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
            top: v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementReportsMicrosoftGraphGetComplianceSettingNonComplianceReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetConfigurationPolicyNonComplianceReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetConfigurationPolicyNonComplianceSummaryReport:
    t.procedure
      .input(
        v.partial(
          v.object({
            filter: v.nullable(v.string()),
            groupBy: v.array(v.nullable(v.string())),
            name: v.nullable(v.string()),
            orderBy: v.array(v.nullable(v.string())),
            search: v.nullable(v.string()),
            select: v.array(v.nullable(v.string())),
            sessionId: v.nullable(v.string()),
            skip: v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
            top: v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementReportsMicrosoftGraphGetConfigurationSettingNonComplianceReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetDeviceManagementIntentPerSettingContributingProfiles:
    t.procedure
      .input(
        v.partial(
          v.object({
            filter: v.nullable(v.string()),
            groupBy: v.array(v.nullable(v.string())),
            name: v.nullable(v.string()),
            orderBy: v.array(v.nullable(v.string())),
            search: v.nullable(v.string()),
            select: v.array(v.nullable(v.string())),
            sessionId: v.nullable(v.string()),
            skip: v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
            top: v.nullable(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementReportsMicrosoftGraphGetDeviceManagementIntentSettingsReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetDeviceNonComplianceReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetDevicesWithoutCompliancePolicyReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetHistoricalReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetNoncompliantDevicesAndSettingsReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceMetadata: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceSummaryReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetReportFilters: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetSettingNonComplianceReport: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.nullable(v.string()),
          groupBy: v.array(v.nullable(v.string())),
          name: v.nullable(v.string()),
          orderBy: v.array(v.nullable(v.string())),
          search: v.nullable(v.string()),
          select: v.array(v.nullable(v.string())),
          sessionId: v.nullable(v.string()),
          skip: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
          top: v.nullable(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementResourceOperations: t.procedure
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
                'actionName',
                'actionName desc',
                'description',
                'description desc',
                'resourceName',
                'resourceName desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'actionName', 'description', 'resourceName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(
      v.object({
        'resourceOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'actionName', 'description', 'resourceName'])),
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
    .output(MicrosoftGraphResourceOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(v.object({ 'resourceOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(
      v.object({ 'resourceOperation-id': v.string(), body: MicrosoftGraphResourceOperationSchema }),
    )
    .output(MicrosoftGraphResourceOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignments: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'resourceScopes',
                'resourceScopes desc',
                'members',
                'members desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'resourceScopes',
                'members',
                'roleDefinition',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(
      v.object({
        'deviceAndAppManagementRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'resourceScopes',
                'members',
                'roleDefinition',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(v.object({ 'deviceAndAppManagementRoleAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(
      v.object({
        'deviceAndAppManagementRoleAssignment-id': v.string(),
        body: MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitions: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isBuiltIn',
                'isBuiltIn desc',
                'rolePermissions',
                'rolePermissions desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'rolePermissions',
                'roleAssignments',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'roleAssignments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(
      v.object({
        'roleDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'rolePermissions',
                'roleAssignments',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'roleAssignments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(v.object({ 'roleDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(v.object({ 'roleDefinition-id': v.string(), body: MicrosoftGraphRoleDefinitionSchema }))
    .output(MicrosoftGraphRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments: t.procedure
    .input(
      v.object({
        'roleDefinition-id': v.string(),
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'resourceScopes',
                'resourceScopes desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'description', 'displayName', 'resourceScopes', 'roleDefinition']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments: t.procedure
    .input(v.object({ 'roleDefinition-id': v.string(), body: MicrosoftGraphRoleAssignmentSchema }))
    .output(MicrosoftGraphRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsCount: t.procedure
    .input(
      v.object({
        'roleDefinition-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(
      v.object({
        'roleDefinition-id': v.string(),
        'roleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist(['id', 'description', 'displayName', 'resourceScopes', 'roleDefinition']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(v.object({ 'roleDefinition-id': v.string(), 'roleAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(
      v.object({
        'roleDefinition-id': v.string(),
        'roleAssignment-id': v.string(),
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
        v.object({
          'roleDefinition-id': v.string(),
          'roleAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'rolePermissions',
                  'roleAssignments',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'roleAssignments'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementSoftwareUpdateStatusSummary: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphSoftwareUpdateStatusSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartners: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'appAuthorized',
                'displayName',
                'enabled',
                'lastConnectionDateTime',
                'url',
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId: t.procedure
    .input(
      v.object({
        'telecomExpenseManagementPartner-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'appAuthorized',
                'displayName',
                'enabled',
                'lastConnectionDateTime',
                'url',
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
    .output(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId:
    t.procedure
      .input(v.object({ 'telecomExpenseManagementPartner-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId:
    t.procedure
      .input(
        v.object({
          'telecomExpenseManagementPartner-id': v.string(),
          body: MicrosoftGraphTelecomExpenseManagementPartnerSchema,
        }),
      )
      .output(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditions: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'acceptanceStatuses', 'assignments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'acceptanceStatuses', 'assignments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(v.object({ 'termsAndConditions-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        body: MicrosoftGraphTermsAndConditionsSchema,
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses: t.procedure
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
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
                'acceptedDateTime',
                'acceptedDateTime desc',
                'acceptedVersion',
                'acceptedVersion desc',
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
                'acceptedDateTime',
                'acceptedVersion',
                'userDisplayName',
                'userPrincipalName',
                'termsAndConditions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'termsAndConditions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses: t.procedure
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        body: MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema,
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesCount: t.procedure
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        v.object({
          'termsAndConditions-id': v.string(),
          'termsAndConditionsAcceptanceStatus-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'acceptedDateTime',
                  'acceptedVersion',
                  'userDisplayName',
                  'userPrincipalName',
                  'termsAndConditions',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'termsAndConditions'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        v.object({
          'termsAndConditions-id': v.string(),
          'termsAndConditionsAcceptanceStatus-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        v.object({
          'termsAndConditions-id': v.string(),
          'termsAndConditionsAcceptanceStatus-id': v.string(),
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
        v.object({
          'termsAndConditions-id': v.string(),
          'termsAndConditionsAcceptanceStatus-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'acceptanceStatuses', 'assignments'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments: t.procedure
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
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
    .output(MicrosoftGraphTermsAndConditionsAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments: t.procedure
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        body: MicrosoftGraphTermsAndConditionsAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphTermsAndConditionsAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsCount: t.procedure
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        v.object({
          'termsAndConditions-id': v.string(),
          'termsAndConditionsAssignment-id': v.string(),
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
      .output(MicrosoftGraphTermsAndConditionsAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        v.object({
          'termsAndConditions-id': v.string(),
          'termsAndConditionsAssignment-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        v.object({
          'termsAndConditions-id': v.string(),
          'termsAndConditionsAssignment-id': v.string(),
          body: MicrosoftGraphTermsAndConditionsAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphTermsAndConditionsAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTroubleshootingEvents: t.procedure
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
                'correlationId',
                'correlationId desc',
                'eventDateTime',
                'eventDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'correlationId', 'eventDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(
      v.object({
        'deviceManagementTroubleshootingEvent-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'correlationId', 'eventDateTime'])),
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
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(v.object({ 'deviceManagementTroubleshootingEvent-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(
      v.object({
        'deviceManagementTroubleshootingEvent-id': v.string(),
        body: MicrosoftGraphDeviceManagementTroubleshootingEventSchema,
      }),
    )
    .output(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentities: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId: t.procedure
    .input(
      v.object({
        'windowsAutopilotDeviceIdentity-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(v.object({ 'windowsAutopilotDeviceIdentity-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId: t.procedure
    .input(
      v.object({
        'windowsAutopilotDeviceIdentity-id': v.string(),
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
        v.object({
          'windowsAutopilotDeviceIdentity-id': v.string(),
          addressableUserName: v.optional(v.nullable(v.string())),
          userPrincipalName: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUnassignUserFromDevice:
    t.procedure
      .input(v.object({ 'windowsAutopilotDeviceIdentity-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUpdateDeviceProperties:
    t.procedure
      .input(
        v.object({
          'windowsAutopilotDeviceIdentity-id': v.string(),
          addressableUserName: v.optional(v.nullable(v.string())),
          displayName: v.optional(v.nullable(v.string())),
          groupTag: v.optional(v.nullable(v.string())),
          userPrincipalName: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummaries: t.procedure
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
                'applicationName',
                'applicationName desc',
                'applicationType',
                'applicationType desc',
                'deviceCount',
                'deviceCount desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'applicationName', 'applicationType', 'deviceCount'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(
        v.object({
          'windowsInformationProtectionAppLearningSummary-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'applicationName', 'applicationType', 'deviceCount'])),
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
      .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(v.object({ 'windowsInformationProtectionAppLearningSummary-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(
        v.object({
          'windowsInformationProtectionAppLearningSummary-id': v.string(),
          body: MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema,
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummaries: t.procedure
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
              v.picklist(['id', 'id desc', 'deviceCount', 'deviceCount desc', 'url', 'url desc']),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'deviceCount', 'url'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(
        v.object({
          'windowsInformationProtectionNetworkLearningSummary-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deviceCount', 'url'])),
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
      .output(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(v.object({ 'windowsInformationProtectionNetworkLearningSummary-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(
        v.object({
          'windowsInformationProtectionNetworkLearningSummary-id': v.string(),
          body: MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
        }),
      )
      .output(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
