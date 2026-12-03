import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagement: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementApplePushNotificationCertificate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplePushNotificationCertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementApplePushNotificationCertificate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementApplePushNotificationCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphApplePushNotificationCertificateSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphApplePushNotificationCertificateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementApplePushNotificationCertificateMicrosoftGraphDownloadApplePushNotificationCertificateSigningRequest:
    t.procedure
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementAuditEvents: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuditEventCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementAuditEvents: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAuditEventSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuditEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementAuditEventsCount: t.procedure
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
  getDeviceManagementAuditEventsMicrosoftGraphGetAuditActivityTypesCategoryCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.NullOr(Schema.String),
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
  getDeviceManagementAuditEventsMicrosoftGraphGetAuditCategories: t.procedure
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
  getDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'auditEvent-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuditEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'auditEvent-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementAuditEventsAuditEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'auditEvent-id': Schema.String, body: MicrosoftGraphAuditEventSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuditEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartners: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphComplianceManagementPartnerCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementComplianceManagementPartners: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphComplianceManagementPartnerSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphComplianceManagementPartnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementComplianceManagementPartnersCount: t.procedure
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
  getDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'complianceManagementPartner-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphComplianceManagementPartnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'complianceManagementPartner-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'complianceManagementPartner-id': Schema.String,
          body: MicrosoftGraphComplianceManagementPartnerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphComplianceManagementPartnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementConditionalAccessSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'enabled',
                'excludedGroups',
                'includedGroups',
                'overrideDefaultRule',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementConditionalAccessSettings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementConditionalAccessSettings: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedApps: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deviceCount',
                'displayName',
                'platform',
                'publisher',
                'sizeInByte',
                'version',
                'managedDevices',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'managedDevices'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDetectedAppCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDetectedApps: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDetectedAppSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDetectedAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsCount: t.procedure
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
  getDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'detectedApp-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deviceCount',
                'displayName',
                'platform',
                'publisher',
                'sizeInByte',
                'version',
                'managedDevices',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'managedDevices'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDetectedAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'detectedApp-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDetectedAppsDetectedAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'detectedApp-id': Schema.String, body: MicrosoftGraphDetectedAppSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDetectedAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'detectedApp-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'deviceCompliancePolicyStates',
                'deviceConfigurationStates',
                'deviceCategory',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'detectedApp-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesManagedDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'detectedApp-id': Schema.String,
          'managedDevice-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'deviceCompliancePolicyStates',
                'deviceConfigurationStates',
                'deviceCategory',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategories: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'description', 'displayName'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCategoryCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCategories: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCategorySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCategoriesCount: t.procedure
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
  getDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCategory-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'description', 'displayName'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'deviceCategory-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCategoriesDeviceCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCategory-id': Schema.String,
          body: MicrosoftGraphDeviceCategorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicies: t.procedure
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
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'scheduledActionsForRule',
                'userStatuses',
                'userStatusOverview',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'scheduledActionsForRule',
                'userStatuses',
                'userStatusOverview',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePolicies: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesCount: t.procedure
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
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'scheduledActionsForRule',
                'userStatuses',
                'userStatusOverview',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'deviceCompliancePolicy-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
          body: MicrosoftGraphDeviceCompliancePolicySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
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
        MicrosoftGraphDeviceCompliancePolicyAssignmentCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
          body: MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceCompliancePolicyAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceCompliancePolicyAssignment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceCompliancePolicyAssignment-id': Schema.String,
            body: MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            body: MicrosoftGraphSettingStateDeviceSummarySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSettingStateDeviceSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'settingStateDeviceSummary-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSettingStateDeviceSummarySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'settingStateDeviceSummary-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'settingStateDeviceSummary-id': Schema.String,
            body: MicrosoftGraphSettingStateDeviceSummarySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSettingStateDeviceSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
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
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceDeviceOverviewSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ 'deviceCompliancePolicy-id': Schema.String })),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceDeviceOverviewSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceDeviceOverviewSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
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
      Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceDeviceStatusCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
          body: MicrosoftGraphDeviceComplianceDeviceStatusSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceDeviceStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceDeviceStatus-id': Schema.String,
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
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceDeviceStatusSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceDeviceStatus-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceDeviceStatus-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceDeviceStatusSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceDeviceStatusSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdMicrosoftGraphAssign:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            assignments: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          (() => {
            const M0 = BaseCollectionPaginationCountResponseSchema
            const M1 = Schema.Struct({
              value: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
                    Schema.NullOr(Schema.Struct({})),
                  ]),
                ),
              ),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdMicrosoftGraphScheduleActionsForRules:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            deviceComplianceScheduledActionForRules: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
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
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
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
              Schema.Array(Schema.Literals(['id', 'id desc', 'ruleName', 'ruleName desc'])).check(
                Schema.isUnique(),
              ),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'ruleName', 'scheduledActionConfigurations']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'scheduledActionConfigurations'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphDeviceComplianceScheduledActionForRuleCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceScheduledActionForRule-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'ruleName', 'scheduledActionConfigurations']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'scheduledActionConfigurations'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceScheduledActionForRule-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceScheduledActionForRule-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceScheduledActionForRule-id': Schema.String,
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
                  'actionType',
                  'actionType desc',
                  'gracePeriodHours',
                  'gracePeriodHours desc',
                  'notificationMessageCCList',
                  'notificationMessageCCList desc',
                  'notificationTemplateId',
                  'notificationTemplateId desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'actionType',
                  'gracePeriodHours',
                  'notificationMessageCCList',
                  'notificationTemplateId',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceActionItemCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceScheduledActionForRule-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceActionItemSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceActionItemSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceScheduledActionForRule-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceScheduledActionForRule-id': Schema.String,
            'deviceComplianceActionItem-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'actionType',
                  'gracePeriodHours',
                  'notificationMessageCCList',
                  'notificationTemplateId',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceActionItemSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceScheduledActionForRule-id': Schema.String,
            'deviceComplianceActionItem-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceScheduledActionForRule-id': Schema.String,
            'deviceComplianceActionItem-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceActionItemSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceActionItemSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceUserOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ 'deviceCompliancePolicy-id': Schema.String })),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceUserOverviewSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceUserOverviewSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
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
      Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceUserStatusCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
          body: MicrosoftGraphDeviceComplianceUserStatusSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceUserStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceCompliancePolicy-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceUserStatus-id': Schema.String,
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
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceUserStatusSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceUserStatus-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicy-id': Schema.String,
            'deviceComplianceUserStatus-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceUserStatusSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceUserStatusSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementDeviceCompliancePolicyDeviceStateSummary: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummaries: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'deviceComplianceSettingStates'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphDeviceCompliancePolicySettingStateSummaryCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceCompliancePolicySettingStateSummaries: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema))
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesCount: t.procedure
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
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicySettingStateSummary-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'deviceComplianceSettingStates'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'deviceCompliancePolicySettingStateSummary-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicySettingStateSummary-id': Schema.String,
            body: MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicySettingStateSummary-id': Schema.String,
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphDeviceComplianceSettingStateCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicySettingStateSummary-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceSettingStateSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceSettingStateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicySettingStateSummary-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicySettingStateSummary-id': Schema.String,
            'deviceComplianceSettingState-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceSettingStateSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicySettingStateSummary-id': Schema.String,
            'deviceComplianceSettingState-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceCompliancePolicySettingStateSummary-id': Schema.String,
            'deviceComplianceSettingState-id': Schema.String,
            body: MicrosoftGraphDeviceComplianceSettingStateSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceComplianceSettingStateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'compliantDeviceCount',
                'conflictDeviceCount',
                'errorDeviceCount',
                'nonCompliantDeviceCount',
                'notApplicableDeviceCount',
                'remediatedDeviceCount',
                'unknownDeviceCount',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementDeviceConfigurationDeviceStateSummaries: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurations: t.procedure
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
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'userStatuses',
                'userStatusOverview',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'userStatuses',
                'userStatusOverview',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsCount: t.procedure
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
  getDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'assignments',
                'deviceSettingStateSummaries',
                'deviceStatuses',
                'deviceStatusOverview',
                'userStatuses',
                'userStatusOverview',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'deviceConfiguration-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          body: MicrosoftGraphDeviceConfigurationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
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
        MicrosoftGraphDeviceConfigurationAssignmentCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          body: MicrosoftGraphDeviceConfigurationAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'deviceConfigurationAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationAssignmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'deviceConfigurationAssignment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'deviceConfigurationAssignment-id': Schema.String,
            body: MicrosoftGraphDeviceConfigurationAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphSettingStateDeviceSummaryCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummaries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            body: MicrosoftGraphSettingStateDeviceSummarySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSettingStateDeviceSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'settingStateDeviceSummary-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSettingStateDeviceSummarySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'settingStateDeviceSummary-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'settingStateDeviceSummary-id': Schema.String,
            body: MicrosoftGraphSettingStateDeviceSummarySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSettingStateDeviceSummarySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationDeviceOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'deviceConfiguration-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          body: MicrosoftGraphDeviceConfigurationDeviceOverviewSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationDeviceOverviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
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
        MicrosoftGraphDeviceConfigurationDeviceStatusCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          body: MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationDeviceStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'deviceConfigurationDeviceStatus-id': Schema.String,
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
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationDeviceStatusSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'deviceConfigurationDeviceStatus-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'deviceConfigurationDeviceStatus-id': Schema.String,
            body: MicrosoftGraphDeviceConfigurationDeviceStatusSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationDeviceStatusSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphAssign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          assignments: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphDeviceConfigurationAssignmentSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphDeviceConfigurationAssignmentSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphGetOmaSettingPlainTextValueSecretReferenceValueIdSecretReferenceValueId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            secretReferenceValueId: Schema.NullOr(Schema.String),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({ value: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationUserOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'deviceConfiguration-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          body: MicrosoftGraphDeviceConfigurationUserOverviewSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationUserOverviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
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
        MicrosoftGraphDeviceConfigurationUserStatusCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          body: MicrosoftGraphDeviceConfigurationUserStatusSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationUserStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceConfiguration-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'deviceConfigurationUserStatus-id': Schema.String,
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
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationUserStatusSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'deviceConfigurationUserStatus-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceConfiguration-id': Schema.String,
            'deviceConfigurationUserStatus-id': Schema.String,
            body: MicrosoftGraphDeviceConfigurationUserStatusSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationUserStatusSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurations: t.procedure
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
                'priority',
                'priority desc',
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
                'priority',
                'version',
                'assignments',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphDeviceEnrollmentConfigurationCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceEnrollmentConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceEnrollmentConfigurationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceEnrollmentConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceEnrollmentConfigurationsCount: t.procedure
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
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceEnrollmentConfiguration-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'priority',
                'version',
                'assignments',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'assignments'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceEnrollmentConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'deviceEnrollmentConfiguration-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceEnrollmentConfiguration-id': Schema.String,
          body: MicrosoftGraphDeviceEnrollmentConfigurationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceEnrollmentConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceEnrollmentConfiguration-id': Schema.String,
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
          MicrosoftGraphEnrollmentConfigurationAssignmentCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceEnrollmentConfiguration-id': Schema.String,
            body: MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEnrollmentConfigurationAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceEnrollmentConfiguration-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceEnrollmentConfiguration-id': Schema.String,
            'enrollmentConfigurationAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEnrollmentConfigurationAssignmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceEnrollmentConfiguration-id': Schema.String,
            'enrollmentConfigurationAssignment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceEnrollmentConfiguration-id': Schema.String,
            'enrollmentConfigurationAssignment-id': Schema.String,
            body: MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphEnrollmentConfigurationAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdMicrosoftGraphAssign:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceEnrollmentConfiguration-id': Schema.String,
            enrollmentConfigurationAssignments: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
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
  postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdMicrosoftGraphSetPriority:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceEnrollmentConfiguration-id': Schema.String,
            priority: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementDeviceManagementPartners: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementPartnerCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceManagementPartners: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementPartnerSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementPartnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementDeviceManagementPartnersCount: t.procedure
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
  getDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceManagementPartner-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementPartnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'deviceManagementPartner-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceManagementPartner-id': Schema.String,
          body: MicrosoftGraphDeviceManagementPartnerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementPartnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementDeviceManagementPartnersDeviceManagementPartnerIdMicrosoftGraphTerminate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ 'deviceManagementPartner-id': Schema.String })),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementExchangeConnectors: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphDeviceManagementExchangeConnectorCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementExchangeConnectors: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementExchangeConnectorSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementExchangeConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementExchangeConnectorsCount: t.procedure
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
  getDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceManagementExchangeConnector-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementExchangeConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'deviceManagementExchangeConnector-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceManagementExchangeConnector-id': Schema.String,
          body: MicrosoftGraphDeviceManagementExchangeConnectorSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementExchangeConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorIdMicrosoftGraphSync:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'deviceManagementExchangeConnector-id': Schema.String,
            syncType: Schema.optionalKey(
              MicrosoftGraphDeviceManagementExchangeConnectorSyncTypeSchema,
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentities: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'assignedUserPrincipalName',
                'groupTag',
                'hardwareIdentifier',
                'importId',
                'productKey',
                'serialNumber',
                'state',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphImportedWindowsAutopilotDeviceIdentityCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementImportedWindowsAutopilotDeviceIdentities: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentitiesCount: t.procedure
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
  postDeviceManagementImportedWindowsAutopilotDeviceIdentitiesMicrosoftGraphImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          importedWindowsAutopilotDeviceIdentities: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BaseCollectionPaginationCountResponseSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'importedWindowsAutopilotDeviceIdentity-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'assignedUserPrincipalName',
                  'groupTag',
                  'hardwareIdentifier',
                  'importId',
                  'productKey',
                  'serialNumber',
                  'state',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'importedWindowsAutopilotDeviceIdentity-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'importedWindowsAutopilotDeviceIdentity-id': Schema.String,
            body: MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementIosUpdateStatuses: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIosUpdateDeviceStatusCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementIosUpdateStatuses: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphIosUpdateDeviceStatusSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIosUpdateDeviceStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementIosUpdateStatusesCount: t.procedure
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
  getDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'iosUpdateDeviceStatus-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIosUpdateDeviceStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'iosUpdateDeviceStatus-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'iosUpdateDeviceStatus-id': Schema.String,
          body: MicrosoftGraphIosUpdateDeviceStatusSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIosUpdateDeviceStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDeviceOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'deviceExchangeAccessStateSummary',
                'deviceOperatingSystemSummary',
                'dualEnrolledDeviceCount',
                'enrolledDeviceCount',
                'mdmEnrolledCount',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevices: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'deviceCompliancePolicyStates',
                'deviceConfigurationStates',
                'deviceCategory',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevices: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesCount: t.procedure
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
  getDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'deviceCompliancePolicyStates',
                'deviceConfigurationStates',
                'deviceCategory',
                'users',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementManagedDevicesManagedDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          body: MicrosoftGraphManagedDeviceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphManagedDeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'description', 'displayName'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          body: MicrosoftGraphDeviceCategorySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'platformType',
                'settingCount',
                'settingStates',
                'state',
                'version',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyStateCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          body: MicrosoftGraphDeviceCompliancePolicyStateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDevice-id': Schema.String,
            'deviceCompliancePolicyState-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'displayName',
                  'platformType',
                  'settingCount',
                  'settingStates',
                  'state',
                  'version',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyStateSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDevice-id': Schema.String,
            'deviceCompliancePolicyState-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDevice-id': Schema.String,
            'deviceCompliancePolicyState-id': Schema.String,
            body: MicrosoftGraphDeviceCompliancePolicyStateSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceCompliancePolicyStateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'platformType',
                'settingCount',
                'settingStates',
                'state',
                'version',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationStateCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          body: MicrosoftGraphDeviceConfigurationStateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationStateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDevice-id': Schema.String,
            'deviceConfigurationState-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'displayName',
                  'platformType',
                  'settingCount',
                  'settingStates',
                  'state',
                  'version',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationStateSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDevice-id': Schema.String,
            'deviceConfigurationState-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDevice-id': Schema.String,
            'deviceConfigurationState-id': Schema.String,
            body: MicrosoftGraphDeviceConfigurationStateSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceConfigurationStateSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphBypassActivationLock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphCleanWindowsDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          keepUserData: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDeleteUserFromSharedAppleDevice:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDevice-id': Schema.String,
            userPrincipalName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDisableLostMode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLocateDevice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLogoutSharedAppleDeviceActiveUser:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRebootNow: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRecoverPasscode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRemoteLock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRequestRemoteAssistance:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphResetPasscode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRetire: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphShutDown: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphSyncDevice: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphUpdateWindowsDeviceAccount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'managedDevice-id': Schema.String,
            updateWindowsDeviceAccountActionParameter: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphUpdateWindowsDeviceAccountActionParameterSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderScan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          quickScan: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderUpdateSignatures:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ 'managedDevice-id': Schema.String })))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWipe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
          keepEnrollmentData: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          keepUserData: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          macOsUnlockCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
          persistEsimDataPlan: Schema.NullOr(Schema.Boolean).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementManagedDevicesManagedDeviceIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'managedDevice-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMicrosoftGraphGetEffectivePermissionsScopeScope: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.NullOr(Schema.String),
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
            value: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphRolePermissionSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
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
  getDeviceManagementMicrosoftGraphVerifyWindowsEnrollmentAutoDiscoveryDomainNameDomainName:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.NullOr(Schema.String) })))
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            value: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementMobileThreatDefenseConnectors: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphMobileThreatDefenseConnectorCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementMobileThreatDefenseConnectors: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphMobileThreatDefenseConnectorSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileThreatDefenseConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementMobileThreatDefenseConnectorsCount: t.procedure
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
  getDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileThreatDefenseConnector-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileThreatDefenseConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'mobileThreatDefenseConnector-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'mobileThreatDefenseConnector-id': Schema.String,
          body: MicrosoftGraphMobileThreatDefenseConnectorSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphMobileThreatDefenseConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplates: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'brandingOptions',
                'defaultLocale',
                'displayName',
                'lastModifiedDateTime',
                'roleScopeTagIds',
                'localizedNotificationMessages',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'localizedNotificationMessages'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphNotificationMessageTemplateCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementNotificationMessageTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphNotificationMessageTemplateSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphNotificationMessageTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplatesCount: t.procedure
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
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notificationMessageTemplate-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'brandingOptions',
                'defaultLocale',
                'displayName',
                'lastModifiedDateTime',
                'roleScopeTagIds',
                'localizedNotificationMessages',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'localizedNotificationMessages'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphNotificationMessageTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'notificationMessageTemplate-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'notificationMessageTemplate-id': Schema.String,
          body: MicrosoftGraphNotificationMessageTemplateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphNotificationMessageTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'notificationMessageTemplate-id': Schema.String,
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'isDefault',
                  'lastModifiedDateTime',
                  'locale',
                  'messageTemplate',
                  'subject',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphLocalizedNotificationMessageCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'notificationMessageTemplate-id': Schema.String,
            body: MicrosoftGraphLocalizedNotificationMessageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphLocalizedNotificationMessageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'notificationMessageTemplate-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'notificationMessageTemplate-id': Schema.String,
            'localizedNotificationMessage-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'isDefault',
                  'lastModifiedDateTime',
                  'locale',
                  'messageTemplate',
                  'subject',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphLocalizedNotificationMessageSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'notificationMessageTemplate-id': Schema.String,
            'localizedNotificationMessage-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'notificationMessageTemplate-id': Schema.String,
            'localizedNotificationMessage-id': Schema.String,
            body: MicrosoftGraphLocalizedNotificationMessageSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphLocalizedNotificationMessageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdMicrosoftGraphSendTestMessage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'notificationMessageTemplate-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementRemoteAssistancePartners: t.procedure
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
                'lastConnectionDateTime',
                'lastConnectionDateTime desc',
                'onboardingStatus',
                'onboardingStatus desc',
                'onboardingUrl',
                'onboardingUrl desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'lastConnectionDateTime',
                'onboardingStatus',
                'onboardingUrl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphRemoteAssistancePartnerCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartners: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphRemoteAssistancePartnerSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRemoteAssistancePartnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRemoteAssistancePartnersCount: t.procedure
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
  getDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'remoteAssistancePartner-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'lastConnectionDateTime',
                'onboardingStatus',
                'onboardingUrl',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRemoteAssistancePartnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'remoteAssistancePartner-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'remoteAssistancePartner-id': Schema.String,
          body: MicrosoftGraphRemoteAssistancePartnerSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRemoteAssistancePartnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphBeginOnboarding:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ 'remoteAssistancePartner-id': Schema.String })),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphDisconnect:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ 'remoteAssistancePartner-id': Schema.String })),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'exportJobs'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'exportJobs'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementReportsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementReports: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDeviceManagementReports: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementReportsSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementReportsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReportsExportJobs: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementExportJobCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsExportJobs: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementExportJobSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementExportJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementReportsExportJobsCount: t.procedure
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
  getDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceManagementExportJob-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementExportJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'deviceManagementExportJob-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementReportsExportJobsDeviceManagementExportJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceManagementExportJob-id': Schema.String,
          body: MicrosoftGraphDeviceManagementExportJobSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementExportJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementReportsMicrosoftGraphGetCachedReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
            groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            search: Schema.optionalKey(Schema.NullOr(Schema.String)),
            select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
            skip: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
            top: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
            groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            search: Schema.optionalKey(Schema.NullOr(Schema.String)),
            select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
            skip: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
            top: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
            groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            search: Schema.optionalKey(Schema.NullOr(Schema.String)),
            select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
            sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
            skip: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
            top: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt32(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          groupBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderBy: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          search: Schema.optionalKey(Schema.NullOr(Schema.String)),
          select: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          sessionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skip: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ),
          ),
          top: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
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
                'actionName',
                'actionName desc',
                'description',
                'description desc',
                'resourceName',
                'resourceName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'actionName', 'description', 'resourceName']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphResourceOperationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementResourceOperations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphResourceOperationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphResourceOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementResourceOperationsCount: t.procedure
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
  getDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'resourceOperation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'actionName', 'description', 'resourceName']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphResourceOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'resourceOperation-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementResourceOperationsResourceOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'resourceOperation-id': Schema.String,
          body: MicrosoftGraphResourceOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphResourceOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignments: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'resourceScopes',
                'resourceScopes desc',
                'members',
                'members desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'resourceScopes',
                'members',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'roleDefinition'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphDeviceAndAppManagementRoleAssignmentCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleAssignmentsCount: t.procedure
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
  getDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceAndAppManagementRoleAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'resourceScopes',
                'members',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'roleDefinition'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'deviceAndAppManagementRoleAssignment-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceAndAppManagementRoleAssignment-id': Schema.String,
          body: MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitions: t.procedure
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isBuiltIn',
                'isBuiltIn desc',
                'rolePermissions',
                'rolePermissions desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'rolePermissions',
                'roleAssignments',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'roleAssignments'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleDefinitionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphRoleDefinitionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsCount: t.procedure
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
  getDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'roleDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'rolePermissions',
                'roleAssignments',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'roleAssignments'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'roleDefinition-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleDefinitionsRoleDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'roleDefinition-id': Schema.String,
          body: MicrosoftGraphRoleDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'roleDefinition-id': Schema.String,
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'resourceScopes',
                'resourceScopes desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'resourceScopes',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'roleDefinition'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleAssignmentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'roleDefinition-id': Schema.String,
          body: MicrosoftGraphRoleAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'roleDefinition-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'roleDefinition-id': Schema.String,
          'roleAssignment-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'description',
                'displayName',
                'resourceScopes',
                'roleDefinition',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'roleDefinition'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'roleDefinition-id': Schema.String, 'roleAssignment-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'roleDefinition-id': Schema.String,
          'roleAssignment-id': Schema.String,
          body: MicrosoftGraphRoleAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentIdRoleDefinition:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'roleDefinition-id': Schema.String,
            'roleAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'description',
                  'displayName',
                  'isBuiltIn',
                  'rolePermissions',
                  'roleAssignments',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'roleAssignments'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphRoleDefinitionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementSoftwareUpdateStatusSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSoftwareUpdateStatusSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartners: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appAuthorized',
                'displayName',
                'enabled',
                'lastConnectionDateTime',
                'url',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphTelecomExpenseManagementPartnerCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTelecomExpenseManagementPartners: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTelecomExpenseManagementPartnerSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTelecomExpenseManagementPartnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTelecomExpenseManagementPartnersCount: t.procedure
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
  getDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'telecomExpenseManagementPartner-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appAuthorized',
                'displayName',
                'enabled',
                'lastConnectionDateTime',
                'url',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTelecomExpenseManagementPartnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'telecomExpenseManagementPartner-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'telecomExpenseManagementPartner-id': Schema.String,
            body: MicrosoftGraphTelecomExpenseManagementPartnerSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTelecomExpenseManagementPartnerSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditions: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'acceptanceStatuses', 'assignments'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditions: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsCount: t.procedure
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
  getDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'termsAndConditions-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'acceptanceStatuses', 'assignments'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'termsAndConditions-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'termsAndConditions-id': Schema.String,
          body: MicrosoftGraphTermsAndConditionsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'termsAndConditions-id': Schema.String,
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
                'acceptedDateTime',
                'acceptedDateTime desc',
                'acceptedVersion',
                'acceptedVersion desc',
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
                'acceptedDateTime',
                'acceptedVersion',
                'userDisplayName',
                'userPrincipalName',
                'termsAndConditions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'termsAndConditions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphTermsAndConditionsAcceptanceStatusCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'termsAndConditions-id': Schema.String,
          body: MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'termsAndConditions-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'termsAndConditions-id': Schema.String,
            'termsAndConditionsAcceptanceStatus-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'acceptedDateTime',
                  'acceptedVersion',
                  'userDisplayName',
                  'userPrincipalName',
                  'termsAndConditions',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'termsAndConditions'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'termsAndConditions-id': Schema.String,
            'termsAndConditionsAcceptanceStatus-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'termsAndConditions-id': Schema.String,
            'termsAndConditionsAcceptanceStatus-id': Schema.String,
            body: MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsAcceptanceStatusSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusIdTermsAndConditions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'termsAndConditions-id': Schema.String,
            'termsAndConditionsAcceptanceStatus-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'acceptanceStatuses', 'assignments'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'termsAndConditions-id': Schema.String,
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
      Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsAssignmentCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'termsAndConditions-id': Schema.String,
          body: MicrosoftGraphTermsAndConditionsAssignmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'termsAndConditions-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'termsAndConditions-id': Schema.String,
            'termsAndConditionsAssignment-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'target'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsAssignmentSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'termsAndConditions-id': Schema.String,
            'termsAndConditionsAssignment-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'termsAndConditions-id': Schema.String,
            'termsAndConditionsAssignment-id': Schema.String,
            body: MicrosoftGraphTermsAndConditionsAssignmentSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphTermsAndConditionsAssignmentSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementTroubleshootingEvents: t.procedure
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
                'correlationId',
                'correlationId desc',
                'eventDateTime',
                'eventDateTime desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'correlationId', 'eventDateTime'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphDeviceManagementTroubleshootingEventCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementTroubleshootingEvents: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementTroubleshootingEventSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementTroubleshootingEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementTroubleshootingEventsCount: t.procedure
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
  getDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceManagementTroubleshootingEvent-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'correlationId', 'eventDateTime'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementTroubleshootingEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'deviceManagementTroubleshootingEvent-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deviceManagementTroubleshootingEvent-id': Schema.String,
          body: MicrosoftGraphDeviceManagementTroubleshootingEventSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDeviceManagementTroubleshootingEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentities: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphWindowsAutopilotDeviceIdentityCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsAutopilotDeviceIdentities: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsAutopilotDeviceIdentitiesCount: t.procedure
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
  getDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'windowsAutopilotDeviceIdentity-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'windowsAutopilotDeviceIdentity-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'windowsAutopilotDeviceIdentity-id': Schema.String,
          body: MicrosoftGraphWindowsAutopilotDeviceIdentitySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphAssignUserToDevice:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'windowsAutopilotDeviceIdentity-id': Schema.String,
            addressableUserName: Schema.optionalKey(Schema.NullOr(Schema.String)),
            userPrincipalName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUnassignUserFromDevice:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'windowsAutopilotDeviceIdentity-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUpdateDeviceProperties:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'windowsAutopilotDeviceIdentity-id': Schema.String,
            addressableUserName: Schema.optionalKey(Schema.NullOr(Schema.String)),
            displayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
            groupTag: Schema.optionalKey(Schema.NullOr(Schema.String)),
            userPrincipalName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummaries: t.procedure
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
                'applicationName',
                'applicationName desc',
                'applicationType',
                'applicationType desc',
                'deviceCount',
                'deviceCount desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'applicationName', 'applicationType', 'deviceCount']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphWindowsInformationProtectionAppLearningSummaryCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsInformationProtectionAppLearningSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionAppLearningSummariesCount: t.procedure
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
  getDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'windowsInformationProtectionAppLearningSummary-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'applicationName', 'applicationType', 'deviceCount']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'windowsInformationProtectionAppLearningSummary-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'windowsInformationProtectionAppLearningSummary-id': Schema.String,
            body: MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummaries: t.procedure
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
                'deviceCount',
                'deviceCount desc',
                'url',
                'url desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'deviceCount', 'url'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphWindowsInformationProtectionNetworkLearningSummaryCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceManagementWindowsInformationProtectionNetworkLearningSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummariesCount: t.procedure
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
  getDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'windowsInformationProtectionNetworkLearningSummary-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(Schema.Literals(['id', 'deviceCount', 'url'])).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({ 'windowsInformationProtectionNetworkLearningSummary-id': Schema.String }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'windowsInformationProtectionNetworkLearningSummary-id': Schema.String,
            body: MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
