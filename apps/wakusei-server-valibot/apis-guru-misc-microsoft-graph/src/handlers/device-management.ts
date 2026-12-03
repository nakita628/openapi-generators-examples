import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphApplePushNotificationCertificateSchema,
  MicrosoftGraphAuditEventSchema,
  MicrosoftGraphComplianceManagementPartnerSchema,
  MicrosoftGraphDetectedAppSchema,
  MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema,
  MicrosoftGraphDeviceCategorySchema,
  MicrosoftGraphDeviceCompliancePolicyAssignmentSchema,
  MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema,
  MicrosoftGraphDeviceCompliancePolicySchema,
  MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema,
  MicrosoftGraphDeviceComplianceScheduledActionForRuleSchema,
  MicrosoftGraphDeviceConfigurationAssignmentSchema,
  MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema,
  MicrosoftGraphDeviceConfigurationSchema,
  MicrosoftGraphDeviceEnrollmentConfigurationSchema,
  MicrosoftGraphDeviceManagementExchangeConnectorSchema,
  MicrosoftGraphDeviceManagementExchangeConnectorSyncTypeSchema,
  MicrosoftGraphDeviceManagementExportJobSchema,
  MicrosoftGraphDeviceManagementPartnerSchema,
  MicrosoftGraphDeviceManagementReportsSchema,
  MicrosoftGraphDeviceManagementSchema,
  MicrosoftGraphDeviceManagementTroubleshootingEventSchema,
  MicrosoftGraphEnrollmentConfigurationAssignmentSchema,
  MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema,
  MicrosoftGraphIosUpdateDeviceStatusSchema,
  MicrosoftGraphManagedDeviceSchema,
  MicrosoftGraphMobileThreatDefenseConnectorSchema,
  MicrosoftGraphNotificationMessageTemplateSchema,
  MicrosoftGraphOnPremisesConditionalAccessSettingsSchema,
  MicrosoftGraphRemoteAssistancePartnerSchema,
  MicrosoftGraphResourceOperationSchema,
  MicrosoftGraphRoleDefinitionSchema,
  MicrosoftGraphTelecomExpenseManagementPartnerSchema,
  MicrosoftGraphTermsAndConditionsSchema,
  MicrosoftGraphUpdateWindowsDeviceAccountActionParameterSchema,
  MicrosoftGraphWindowsAutopilotDeviceIdentitySchema,
  MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema,
  MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema,
} from '../components'

export const getDeviceManagement = os
  .route({
    method: 'GET',
    path: '/deviceManagement',
    tags: ['deviceManagement.deviceManagement'],
    summary: 'Get deviceManagement',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagement = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement',
    tags: ['deviceManagement.deviceManagement'],
    summary: 'Update deviceManagement',
  })
  .input(MicrosoftGraphDeviceManagementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementApplePushNotificationCertificate = os
  .route({
    method: 'GET',
    path: '/deviceManagement/applePushNotificationCertificate',
    tags: ['deviceManagement.applePushNotificationCertificate'],
    summary: 'Get applePushNotificationCertificate from deviceManagement',
    description: 'Apple push notification certificate.',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementApplePushNotificationCertificate = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/applePushNotificationCertificate',
    tags: ['deviceManagement.applePushNotificationCertificate'],
    summary: 'Delete navigation property applePushNotificationCertificate for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementApplePushNotificationCertificate = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/applePushNotificationCertificate',
    tags: ['deviceManagement.applePushNotificationCertificate'],
    summary: 'Update the navigation property applePushNotificationCertificate in deviceManagement',
  })
  .input(MicrosoftGraphApplePushNotificationCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementApplePushNotificationCertificateMicrosoftGraphDownloadApplePushNotificationCertificateSigningRequest =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/applePushNotificationCertificate/microsoft.graph.downloadApplePushNotificationCertificateSigningRequest()',
      tags: ['deviceManagement.Functions'],
      summary: 'Invoke function downloadApplePushNotificationCertificateSigningRequest',
      description: 'Download Apple push notification certificate signing request',
    })
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementAuditEvents = os
  .route({
    method: 'GET',
    path: '/deviceManagement/auditEvents',
    tags: ['deviceManagement.auditEvent'],
    summary: 'Get auditEvents from deviceManagement',
    description: 'The Audit Events',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementAuditEvents = os
  .route({
    method: 'POST',
    path: '/deviceManagement/auditEvents',
    tags: ['deviceManagement.auditEvent'],
    summary: 'Create new navigation property to auditEvents for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphAuditEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementAuditEventsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/auditEvents/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementAuditEventsMicrosoftGraphGetAuditActivityTypesCategoryCategory = os
  .route({
    method: 'GET',
    path: "/deviceManagement/auditEvents/microsoft.graph.getAuditActivityTypes(category='{category}')",
    tags: ['deviceManagement.Functions'],
    summary: 'Invoke function getAuditActivityTypes',
  })
  .input(
    v.object({
      category: v.nullable(v.string()),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementAuditEventsMicrosoftGraphGetAuditCategories = os
  .route({
    method: 'GET',
    path: '/deviceManagement/auditEvents/microsoft.graph.getAuditCategories()',
    tags: ['deviceManagement.Functions'],
    summary: 'Invoke function getAuditCategories',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementAuditEventsAuditEventId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/auditEvents/{auditEvent-id}',
    tags: ['deviceManagement.auditEvent'],
    summary: 'Get auditEvents from deviceManagement',
    description: 'The Audit Events',
  })
  .input(
    v.object({
      'auditEvent-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementAuditEventsAuditEventId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/auditEvents/{auditEvent-id}',
    tags: ['deviceManagement.auditEvent'],
    summary: 'Delete navigation property auditEvents for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'auditEvent-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementAuditEventsAuditEventId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/auditEvents/{auditEvent-id}',
    tags: ['deviceManagement.auditEvent'],
    summary: 'Update the navigation property auditEvents in deviceManagement',
  })
  .input(v.object({ 'auditEvent-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementComplianceManagementPartners = os
  .route({
    method: 'GET',
    path: '/deviceManagement/complianceManagementPartners',
    tags: ['deviceManagement.complianceManagementPartner'],
    summary: 'Get complianceManagementPartners from deviceManagement',
    description: 'The list of Compliance Management Partners configured by the tenant.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementComplianceManagementPartners = os
  .route({
    method: 'POST',
    path: '/deviceManagement/complianceManagementPartners',
    tags: ['deviceManagement.complianceManagementPartner'],
    summary: 'Create new navigation property to complianceManagementPartners for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphComplianceManagementPartnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementComplianceManagementPartnersCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/complianceManagementPartners/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/complianceManagementPartners/{complianceManagementPartner-id}',
    tags: ['deviceManagement.complianceManagementPartner'],
    summary: 'Get complianceManagementPartners from deviceManagement',
    description: 'The list of Compliance Management Partners configured by the tenant.',
  })
  .input(
    v.object({
      'complianceManagementPartner-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/complianceManagementPartners/{complianceManagementPartner-id}',
    tags: ['deviceManagement.complianceManagementPartner'],
    summary: 'Delete navigation property complianceManagementPartners for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'complianceManagementPartner-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementComplianceManagementPartnersComplianceManagementPartnerId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/complianceManagementPartners/{complianceManagementPartner-id}',
    tags: ['deviceManagement.complianceManagementPartner'],
    summary: 'Update the navigation property complianceManagementPartners in deviceManagement',
  })
  .input(v.object({ 'complianceManagementPartner-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementConditionalAccessSettings = os
  .route({
    method: 'GET',
    path: '/deviceManagement/conditionalAccessSettings',
    tags: ['deviceManagement.onPremisesConditionalAccessSettings'],
    summary: 'Get conditionalAccessSettings from deviceManagement',
    description:
      'The Exchange on premises conditional access settings. On premises conditional access will require devices to be both enrolled and compliant for mail access',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementConditionalAccessSettings = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/conditionalAccessSettings',
    tags: ['deviceManagement.onPremisesConditionalAccessSettings'],
    summary: 'Delete navigation property conditionalAccessSettings for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementConditionalAccessSettings = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/conditionalAccessSettings',
    tags: ['deviceManagement.onPremisesConditionalAccessSettings'],
    summary: 'Update the navigation property conditionalAccessSettings in deviceManagement',
  })
  .input(MicrosoftGraphOnPremisesConditionalAccessSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDetectedApps = os
  .route({
    method: 'GET',
    path: '/deviceManagement/detectedApps',
    tags: ['deviceManagement.detectedApp'],
    summary: 'Get detectedApps from deviceManagement',
    description: 'The list of detected apps associated with a device.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'managedDevices'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDetectedApps = os
  .route({
    method: 'POST',
    path: '/deviceManagement/detectedApps',
    tags: ['deviceManagement.detectedApp'],
    summary: 'Create new navigation property to detectedApps for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDetectedAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDetectedAppsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/detectedApps/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDetectedAppsDetectedAppId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/detectedApps/{detectedApp-id}',
    tags: ['deviceManagement.detectedApp'],
    summary: 'Get detectedApps from deviceManagement',
    description: 'The list of detected apps associated with a device.',
  })
  .input(
    v.object({
      'detectedApp-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'managedDevices'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDetectedAppsDetectedAppId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/detectedApps/{detectedApp-id}',
    tags: ['deviceManagement.detectedApp'],
    summary: 'Delete navigation property detectedApps for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'detectedApp-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDetectedAppsDetectedAppId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/detectedApps/{detectedApp-id}',
    tags: ['deviceManagement.detectedApp'],
    summary: 'Update the navigation property detectedApps in deviceManagement',
  })
  .input(v.object({ 'detectedApp-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDetectedAppsDetectedAppIdManagedDevices = os
  .route({
    method: 'GET',
    path: '/deviceManagement/detectedApps/{detectedApp-id}/managedDevices',
    tags: ['deviceManagement.detectedApp'],
    summary: 'Get managedDevices from deviceManagement',
    description: 'The devices that have the discovered application installed',
  })
  .input(
    v.object({
      'detectedApp-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/detectedApps/{detectedApp-id}/managedDevices/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'detectedApp-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDetectedAppsDetectedAppIdManagedDevicesManagedDeviceId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/detectedApps/{detectedApp-id}/managedDevices/{managedDevice-id}',
    tags: ['deviceManagement.detectedApp'],
    summary: 'Get managedDevices from deviceManagement',
    description: 'The devices that have the discovered application installed',
  })
  .input(
    v.object({
      'detectedApp-id': v.string(),
      'managedDevice-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCategories = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCategories',
    tags: ['deviceManagement.deviceCategory'],
    summary: 'Get deviceCategories from deviceManagement',
    description: 'The list of device categories with the tenant.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'description', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCategories = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceCategories',
    tags: ['deviceManagement.deviceCategory'],
    summary: 'Create new navigation property to deviceCategories for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCategoriesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCategories/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCategoriesDeviceCategoryId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCategories/{deviceCategory-id}',
    tags: ['deviceManagement.deviceCategory'],
    summary: 'Get deviceCategories from deviceManagement',
    description: 'The list of device categories with the tenant.',
  })
  .input(
    v.object({
      'deviceCategory-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'description', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCategoriesDeviceCategoryId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/deviceCategories/{deviceCategory-id}',
    tags: ['deviceManagement.deviceCategory'],
    summary: 'Delete navigation property deviceCategories for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'deviceCategory-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCategoriesDeviceCategoryId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/deviceCategories/{deviceCategory-id}',
    tags: ['deviceManagement.deviceCategory'],
    summary: 'Update the navigation property deviceCategories in deviceManagement',
  })
  .input(v.object({ 'deviceCategory-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePolicies = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCompliancePolicies',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Get deviceCompliancePolicies from deviceManagement',
    description: 'The device compliance policies.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePolicies = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceCompliancePolicies',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Create new navigation property to deviceCompliancePolicies for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceCompliancePolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCompliancePolicies/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Get deviceCompliancePolicies from deviceManagement',
    description: 'The device compliance policies.',
  })
  .input(
    v.object({
      'deviceCompliancePolicy-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Delete navigation property deviceCompliancePolicies for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Update the navigation property deviceCompliancePolicies in deviceManagement',
  })
  .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/assignments',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Get assignments from deviceManagement',
    description: 'The collection of assignments for this compliance policy.',
  })
  .input(
    v.object({
      'deviceCompliancePolicy-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'target', 'target desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'target'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignments = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/assignments',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Create new navigation property to assignments for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/assignments/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/assignments/{deviceCompliancePolicyAssignment-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get assignments from deviceManagement',
      description: 'The collection of assignments for this compliance policy.',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceCompliancePolicyAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/assignments/{deviceCompliancePolicyAssignment-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Delete navigation property assignments for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceCompliancePolicyAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdAssignmentsDeviceCompliancePolicyAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/assignments/{deviceCompliancePolicyAssignment-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Update the navigation property assignments in deviceManagement',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceCompliancePolicyAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummaries =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceSettingStateSummaries',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get deviceSettingStateSummaries from deviceManagement',
      description: 'Compliance Setting State Device Summary',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummaries =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceSettingStateSummaries',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Create new navigation property to deviceSettingStateSummaries for deviceManagement',
      successStatus: 201,
    })
    .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceSettingStateSummaries/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceSettingStateSummaries/{settingStateDeviceSummary-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get deviceSettingStateSummaries from deviceManagement',
      description: 'Compliance Setting State Device Summary',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'settingStateDeviceSummary-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceSettingStateSummaries/{settingStateDeviceSummary-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Delete navigation property deviceSettingStateSummaries for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'settingStateDeviceSummary-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceSettingStateSummariesSettingStateDeviceSummaryId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceSettingStateSummaries/{settingStateDeviceSummary-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Update the navigation property deviceSettingStateSummaries in deviceManagement',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'settingStateDeviceSummary-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceStatusOverview',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get deviceStatusOverview from deviceManagement',
      description: 'Device compliance devices status overview',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceStatusOverview',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Delete navigation property deviceStatusOverview for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusOverview =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceStatusOverview',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Update the navigation property deviceStatusOverview in deviceManagement',
    })
    .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceStatuses',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Get deviceStatuses from deviceManagement',
    description: 'List of DeviceComplianceDeviceStatus.',
  })
  .input(
    v.object({
      'deviceCompliancePolicy-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatuses = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceStatuses',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Create new navigation property to deviceStatuses for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceStatuses/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceStatuses/{deviceComplianceDeviceStatus-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get deviceStatuses from deviceManagement',
      description: 'List of DeviceComplianceDeviceStatus.',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceDeviceStatus-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceStatuses/{deviceComplianceDeviceStatus-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Delete navigation property deviceStatuses for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceDeviceStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdDeviceStatusesDeviceComplianceDeviceStatusId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/deviceStatuses/{deviceComplianceDeviceStatus-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Update the navigation property deviceStatuses in deviceManagement',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceDeviceStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdMicrosoftGraphAssign =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/microsoft.graph.assign',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action assign',
      successStatus: 201,
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdMicrosoftGraphScheduleActionsForRules =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/microsoft.graph.scheduleActionsForRules',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action scheduleActionsForRules',
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get scheduledActionsForRule from deviceManagement',
      description:
        'The list of scheduled action per rule for this compliance policy. This is a required property when creating any individual per-platform compliance policies.',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc', 'ruleName', 'ruleName desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'ruleName', 'scheduledActionConfigurations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'scheduledActionConfigurations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRule =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Create new navigation property to scheduledActionsForRule for deviceManagement',
      successStatus: 201,
    })
    .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/{deviceComplianceScheduledActionForRule-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get scheduledActionsForRule from deviceManagement',
      description:
        'The list of scheduled action per rule for this compliance policy. This is a required property when creating any individual per-platform compliance policies.',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceScheduledActionForRule-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'ruleName', 'scheduledActionConfigurations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'scheduledActionConfigurations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/{deviceComplianceScheduledActionForRule-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Delete navigation property scheduledActionsForRule for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceScheduledActionForRule-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/{deviceComplianceScheduledActionForRule-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Update the navigation property scheduledActionsForRule in deviceManagement',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceScheduledActionForRule-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurations =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/{deviceComplianceScheduledActionForRule-id}/scheduledActionConfigurations',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get scheduledActionConfigurations from deviceManagement',
      description:
        'The list of scheduled action configurations for this compliance policy. Compliance policy must have one and only one block scheduled action.',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceScheduledActionForRule-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurations =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/{deviceComplianceScheduledActionForRule-id}/scheduledActionConfigurations',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary:
        'Create new navigation property to scheduledActionConfigurations for deviceManagement',
      successStatus: 201,
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceScheduledActionForRule-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/{deviceComplianceScheduledActionForRule-id}/scheduledActionConfigurations/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceScheduledActionForRule-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/{deviceComplianceScheduledActionForRule-id}/scheduledActionConfigurations/{deviceComplianceActionItem-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get scheduledActionConfigurations from deviceManagement',
      description:
        'The list of scheduled action configurations for this compliance policy. Compliance policy must have one and only one block scheduled action.',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceScheduledActionForRule-id': v.string(),
        'deviceComplianceActionItem-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/{deviceComplianceScheduledActionForRule-id}/scheduledActionConfigurations/{deviceComplianceActionItem-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Delete navigation property scheduledActionConfigurations for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceScheduledActionForRule-id': v.string(),
        'deviceComplianceActionItem-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdScheduledActionsForRuleDeviceComplianceScheduledActionForRuleIdScheduledActionConfigurationsDeviceComplianceActionItemId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/scheduledActionsForRule/{deviceComplianceScheduledActionForRule-id}/scheduledActionConfigurations/{deviceComplianceActionItem-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Update the navigation property scheduledActionConfigurations in deviceManagement',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceScheduledActionForRule-id': v.string(),
        'deviceComplianceActionItem-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/userStatusOverview',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get userStatusOverview from deviceManagement',
      description: 'Device compliance users status overview',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/userStatusOverview',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Delete navigation property userStatusOverview for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusOverview =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/userStatusOverview',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Update the navigation property userStatusOverview in deviceManagement',
    })
    .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/userStatuses',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Get userStatuses from deviceManagement',
    description: 'List of DeviceComplianceUserStatus.',
  })
  .input(
    v.object({
      'deviceCompliancePolicy-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatuses = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/userStatuses',
    tags: ['deviceManagement.deviceCompliancePolicy'],
    summary: 'Create new navigation property to userStatuses for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'deviceCompliancePolicy-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/userStatuses/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/userStatuses/{deviceComplianceUserStatus-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Get userStatuses from deviceManagement',
      description: 'List of DeviceComplianceUserStatus.',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceUserStatus-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/userStatuses/{deviceComplianceUserStatus-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Delete navigation property userStatuses for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceUserStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePoliciesDeviceCompliancePolicyIdUserStatusesDeviceComplianceUserStatusId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicies/{deviceCompliancePolicy-id}/userStatuses/{deviceComplianceUserStatus-id}',
      tags: ['deviceManagement.deviceCompliancePolicy'],
      summary: 'Update the navigation property userStatuses in deviceManagement',
    })
    .input(
      v.object({
        'deviceCompliancePolicy-id': v.string(),
        'deviceComplianceUserStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePolicyDeviceStateSummary = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCompliancePolicyDeviceStateSummary',
    tags: ['deviceManagement.deviceCompliancePolicyDeviceStateSummary'],
    summary: 'Get deviceCompliancePolicyDeviceStateSummary from deviceManagement',
    description: 'The device compliance state summary for this account.',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePolicyDeviceStateSummary = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/deviceCompliancePolicyDeviceStateSummary',
    tags: ['deviceManagement.deviceCompliancePolicyDeviceStateSummary'],
    summary:
      'Delete navigation property deviceCompliancePolicyDeviceStateSummary for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePolicyDeviceStateSummary = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/deviceCompliancePolicyDeviceStateSummary',
    tags: ['deviceManagement.deviceCompliancePolicyDeviceStateSummary'],
    summary:
      'Update the navigation property deviceCompliancePolicyDeviceStateSummary in deviceManagement',
  })
  .input(MicrosoftGraphDeviceCompliancePolicyDeviceStateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePolicySettingStateSummaries = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries',
    tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
    summary: 'Get deviceCompliancePolicySettingStateSummaries from deviceManagement',
    description: 'The summary states of compliance policy settings for this account.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'deviceComplianceSettingStates'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePolicySettingStateSummaries = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries',
    tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
    summary:
      'Create new navigation property to deviceCompliancePolicySettingStateSummaries for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceCompliancePolicySettingStateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePolicySettingStateSummariesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/{deviceCompliancePolicySettingStateSummary-id}',
      tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
      summary: 'Get deviceCompliancePolicySettingStateSummaries from deviceManagement',
      description: 'The summary states of compliance policy settings for this account.',
    })
    .input(
      v.object({
        'deviceCompliancePolicySettingStateSummary-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'deviceComplianceSettingStates'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/{deviceCompliancePolicySettingStateSummary-id}',
      tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
      summary:
        'Delete navigation property deviceCompliancePolicySettingStateSummaries for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'deviceCompliancePolicySettingStateSummary-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/{deviceCompliancePolicySettingStateSummary-id}',
      tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
      summary:
        'Update the navigation property deviceCompliancePolicySettingStateSummaries in deviceManagement',
    })
    .input(v.object({ 'deviceCompliancePolicySettingStateSummary-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStates =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/{deviceCompliancePolicySettingStateSummary-id}/deviceComplianceSettingStates',
      tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
      summary: 'Get deviceComplianceSettingStates from deviceManagement',
      description: 'Not yet documented',
    })
    .input(
      v.object({
        'deviceCompliancePolicySettingStateSummary-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStates =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/{deviceCompliancePolicySettingStateSummary-id}/deviceComplianceSettingStates',
      tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
      summary:
        'Create new navigation property to deviceComplianceSettingStates for deviceManagement',
      successStatus: 201,
    })
    .input(v.object({ 'deviceCompliancePolicySettingStateSummary-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/{deviceCompliancePolicySettingStateSummary-id}/deviceComplianceSettingStates/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'deviceCompliancePolicySettingStateSummary-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/{deviceCompliancePolicySettingStateSummary-id}/deviceComplianceSettingStates/{deviceComplianceSettingState-id}',
      tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
      summary: 'Get deviceComplianceSettingStates from deviceManagement',
      description: 'Not yet documented',
    })
    .input(
      v.object({
        'deviceCompliancePolicySettingStateSummary-id': v.string(),
        'deviceComplianceSettingState-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/{deviceCompliancePolicySettingStateSummary-id}/deviceComplianceSettingStates/{deviceComplianceSettingState-id}',
      tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
      summary: 'Delete navigation property deviceComplianceSettingStates for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceCompliancePolicySettingStateSummary-id': v.string(),
        'deviceComplianceSettingState-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceCompliancePolicySettingStateSummariesDeviceCompliancePolicySettingStateSummaryIdDeviceComplianceSettingStatesDeviceComplianceSettingStateId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceCompliancePolicySettingStateSummaries/{deviceCompliancePolicySettingStateSummary-id}/deviceComplianceSettingStates/{deviceComplianceSettingState-id}',
      tags: ['deviceManagement.deviceCompliancePolicySettingStateSummary'],
      summary: 'Update the navigation property deviceComplianceSettingStates in deviceManagement',
    })
    .input(
      v.object({
        'deviceCompliancePolicySettingStateSummary-id': v.string(),
        'deviceComplianceSettingState-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationDeviceStateSummaries = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurationDeviceStateSummaries',
    tags: ['deviceManagement.deviceConfigurationDeviceStateSummary'],
    summary: 'Get deviceConfigurationDeviceStateSummaries from deviceManagement',
    description: 'The device configuration device state summary for this account.',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceConfigurationDeviceStateSummaries = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/deviceConfigurationDeviceStateSummaries',
    tags: ['deviceManagement.deviceConfigurationDeviceStateSummary'],
    summary:
      'Delete navigation property deviceConfigurationDeviceStateSummaries for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceConfigurationDeviceStateSummaries = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/deviceConfigurationDeviceStateSummaries',
    tags: ['deviceManagement.deviceConfigurationDeviceStateSummary'],
    summary:
      'Update the navigation property deviceConfigurationDeviceStateSummaries in deviceManagement',
  })
  .input(MicrosoftGraphDeviceConfigurationDeviceStateSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurations = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Get deviceConfigurations from deviceManagement',
    description: 'The device configurations.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceConfigurations = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceConfigurations',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Create new navigation property to deviceConfigurations for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Get deviceConfigurations from deviceManagement',
    description: 'The device configurations.',
  })
  .input(
    v.object({
      'deviceConfiguration-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceConfigurationsDeviceConfigurationId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Delete navigation property deviceConfigurations for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'deviceConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceConfigurationsDeviceConfigurationId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Update the navigation property deviceConfigurations in deviceManagement',
  })
  .input(v.object({ 'deviceConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/assignments',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Get assignments from deviceManagement',
    description: 'The list of assignments for the device configuration profile.',
  })
  .input(
    v.object({
      'deviceConfiguration-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'target', 'target desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'target'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignments = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/assignments',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Create new navigation property to assignments for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'deviceConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/assignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'deviceConfiguration-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/assignments/{deviceConfigurationAssignment-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Get assignments from deviceManagement',
      description: 'The list of assignments for the device configuration profile.',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'deviceConfigurationAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/assignments/{deviceConfigurationAssignment-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Delete navigation property assignments for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'deviceConfigurationAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdAssignmentsDeviceConfigurationAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/assignments/{deviceConfigurationAssignment-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Update the navigation property assignments in deviceManagement',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'deviceConfigurationAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummaries =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceSettingStateSummaries',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Get deviceSettingStateSummaries from deviceManagement',
      description: 'Device Configuration Setting State Device Summary',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummaries =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceSettingStateSummaries',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Create new navigation property to deviceSettingStateSummaries for deviceManagement',
      successStatus: 201,
    })
    .input(v.object({ 'deviceConfiguration-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceSettingStateSummaries/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceSettingStateSummaries/{settingStateDeviceSummary-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Get deviceSettingStateSummaries from deviceManagement',
      description: 'Device Configuration Setting State Device Summary',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'settingStateDeviceSummary-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceSettingStateSummaries/{settingStateDeviceSummary-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Delete navigation property deviceSettingStateSummaries for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'settingStateDeviceSummary-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceSettingStateSummariesSettingStateDeviceSummaryId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceSettingStateSummaries/{settingStateDeviceSummary-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Update the navigation property deviceSettingStateSummaries in deviceManagement',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'settingStateDeviceSummary-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceStatusOverview',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Get deviceStatusOverview from deviceManagement',
    description: 'Device Configuration devices status overview',
  })
  .input(
    v.object({
      'deviceConfiguration-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceStatusOverview',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Delete navigation property deviceStatusOverview for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'deviceConfiguration-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusOverview = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceStatusOverview',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Update the navigation property deviceStatusOverview in deviceManagement',
  })
  .input(v.object({ 'deviceConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceStatuses',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Get deviceStatuses from deviceManagement',
    description: 'Device configuration installation status by device.',
  })
  .input(
    v.object({
      'deviceConfiguration-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatuses = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceStatuses',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Create new navigation property to deviceStatuses for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'deviceConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceStatuses/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'deviceConfiguration-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceStatuses/{deviceConfigurationDeviceStatus-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Get deviceStatuses from deviceManagement',
      description: 'Device configuration installation status by device.',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'deviceConfigurationDeviceStatus-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceStatuses/{deviceConfigurationDeviceStatus-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Delete navigation property deviceStatuses for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'deviceConfigurationDeviceStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdDeviceStatusesDeviceConfigurationDeviceStatusId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/deviceStatuses/{deviceConfigurationDeviceStatus-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Update the navigation property deviceStatuses in deviceManagement',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'deviceConfigurationDeviceStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphAssign = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/microsoft.graph.assign',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action assign',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdMicrosoftGraphGetOmaSettingPlainTextValueSecretReferenceValueIdSecretReferenceValueId =
  os
    .route({
      method: 'GET',
      path: "/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/microsoft.graph.getOmaSettingPlainTextValue(secretReferenceValueId='{secretReferenceValueId}')",
      tags: ['deviceManagement.Functions'],
      summary: 'Invoke function getOmaSettingPlainTextValue',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        secretReferenceValueId: v.nullable(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/userStatusOverview',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Get userStatusOverview from deviceManagement',
    description: 'Device Configuration users status overview',
  })
  .input(
    v.object({
      'deviceConfiguration-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/userStatusOverview',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Delete navigation property userStatusOverview for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'deviceConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusOverview = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/userStatusOverview',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Update the navigation property userStatusOverview in deviceManagement',
  })
  .input(v.object({ 'deviceConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/userStatuses',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Get userStatuses from deviceManagement',
    description: 'Device configuration installation status by user.',
  })
  .input(
    v.object({
      'deviceConfiguration-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatuses = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/userStatuses',
    tags: ['deviceManagement.deviceConfiguration'],
    summary: 'Create new navigation property to userStatuses for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'deviceConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/userStatuses/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'deviceConfiguration-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/userStatuses/{deviceConfigurationUserStatus-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Get userStatuses from deviceManagement',
      description: 'Device configuration installation status by user.',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'deviceConfigurationUserStatus-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/userStatuses/{deviceConfigurationUserStatus-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Delete navigation property userStatuses for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'deviceConfigurationUserStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceConfigurationsDeviceConfigurationIdUserStatusesDeviceConfigurationUserStatusId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceConfigurations/{deviceConfiguration-id}/userStatuses/{deviceConfigurationUserStatus-id}',
      tags: ['deviceManagement.deviceConfiguration'],
      summary: 'Update the navigation property userStatuses in deviceManagement',
    })
    .input(
      v.object({
        'deviceConfiguration-id': v.string(),
        'deviceConfigurationUserStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceEnrollmentConfigurations = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceEnrollmentConfigurations',
    tags: ['deviceManagement.deviceEnrollmentConfiguration'],
    summary: 'Get deviceEnrollmentConfigurations from deviceManagement',
    description: 'The list of device enrollment configurations',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'assignments'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceEnrollmentConfigurations = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceEnrollmentConfigurations',
    tags: ['deviceManagement.deviceEnrollmentConfiguration'],
    summary:
      'Create new navigation property to deviceEnrollmentConfigurations for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceEnrollmentConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceEnrollmentConfigurationsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceEnrollmentConfigurations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}',
    tags: ['deviceManagement.deviceEnrollmentConfiguration'],
    summary: 'Get deviceEnrollmentConfigurations from deviceManagement',
    description: 'The list of device enrollment configurations',
  })
  .input(
    v.object({
      'deviceEnrollmentConfiguration-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'assignments'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}',
      tags: ['deviceManagement.deviceEnrollmentConfiguration'],
      summary: 'Delete navigation property deviceEnrollmentConfigurations for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'deviceEnrollmentConfiguration-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}',
    tags: ['deviceManagement.deviceEnrollmentConfiguration'],
    summary: 'Update the navigation property deviceEnrollmentConfigurations in deviceManagement',
  })
  .input(v.object({ 'deviceEnrollmentConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignments =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/assignments',
      tags: ['deviceManagement.deviceEnrollmentConfiguration'],
      summary: 'Get assignments from deviceManagement',
      description: 'The list of group assignments for the device configuration profile',
    })
    .input(
      v.object({
        'deviceEnrollmentConfiguration-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc', 'target', 'target desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignments =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/assignments',
      tags: ['deviceManagement.deviceEnrollmentConfiguration'],
      summary: 'Create new navigation property to assignments for deviceManagement',
      successStatus: 201,
    })
    .input(v.object({ 'deviceEnrollmentConfiguration-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/assignments/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'deviceEnrollmentConfiguration-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/assignments/{enrollmentConfigurationAssignment-id}',
      tags: ['deviceManagement.deviceEnrollmentConfiguration'],
      summary: 'Get assignments from deviceManagement',
      description: 'The list of group assignments for the device configuration profile',
    })
    .input(
      v.object({
        'deviceEnrollmentConfiguration-id': v.string(),
        'enrollmentConfigurationAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/assignments/{enrollmentConfigurationAssignment-id}',
      tags: ['deviceManagement.deviceEnrollmentConfiguration'],
      summary: 'Delete navigation property assignments for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceEnrollmentConfiguration-id': v.string(),
        'enrollmentConfigurationAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdAssignmentsEnrollmentConfigurationAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/assignments/{enrollmentConfigurationAssignment-id}',
      tags: ['deviceManagement.deviceEnrollmentConfiguration'],
      summary: 'Update the navigation property assignments in deviceManagement',
    })
    .input(
      v.object({
        'deviceEnrollmentConfiguration-id': v.string(),
        'enrollmentConfigurationAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdMicrosoftGraphAssign =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/microsoft.graph.assign',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action assign',
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceEnrollmentConfigurationsDeviceEnrollmentConfigurationIdMicrosoftGraphSetPriority =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceEnrollmentConfigurations/{deviceEnrollmentConfiguration-id}/microsoft.graph.setPriority',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action setPriority',
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceManagementPartners = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceManagementPartners',
    tags: ['deviceManagement.deviceManagementPartner'],
    summary: 'Get deviceManagementPartners from deviceManagement',
    description: 'The list of Device Management Partners configured by the tenant.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceManagementPartners = os
  .route({
    method: 'POST',
    path: '/deviceManagement/deviceManagementPartners',
    tags: ['deviceManagement.deviceManagementPartner'],
    summary: 'Create new navigation property to deviceManagementPartners for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceManagementPartnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceManagementPartnersCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceManagementPartners/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/deviceManagementPartners/{deviceManagementPartner-id}',
    tags: ['deviceManagement.deviceManagementPartner'],
    summary: 'Get deviceManagementPartners from deviceManagement',
    description: 'The list of Device Management Partners configured by the tenant.',
  })
  .input(
    v.object({
      'deviceManagementPartner-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/deviceManagementPartners/{deviceManagementPartner-id}',
    tags: ['deviceManagement.deviceManagementPartner'],
    summary: 'Delete navigation property deviceManagementPartners for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'deviceManagementPartner-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementDeviceManagementPartnersDeviceManagementPartnerId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/deviceManagementPartners/{deviceManagementPartner-id}',
    tags: ['deviceManagement.deviceManagementPartner'],
    summary: 'Update the navigation property deviceManagementPartners in deviceManagement',
  })
  .input(v.object({ 'deviceManagementPartner-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementDeviceManagementPartnersDeviceManagementPartnerIdMicrosoftGraphTerminate =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/deviceManagementPartners/{deviceManagementPartner-id}/microsoft.graph.terminate',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action terminate',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'deviceManagementPartner-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementExchangeConnectors = os
  .route({
    method: 'GET',
    path: '/deviceManagement/exchangeConnectors',
    tags: ['deviceManagement.deviceManagementExchangeConnector'],
    summary: 'Get exchangeConnectors from deviceManagement',
    description: 'The list of Exchange Connectors configured by the tenant.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementExchangeConnectors = os
  .route({
    method: 'POST',
    path: '/deviceManagement/exchangeConnectors',
    tags: ['deviceManagement.deviceManagementExchangeConnector'],
    summary: 'Create new navigation property to exchangeConnectors for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceManagementExchangeConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementExchangeConnectorsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/exchangeConnectors/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/exchangeConnectors/{deviceManagementExchangeConnector-id}',
    tags: ['deviceManagement.deviceManagementExchangeConnector'],
    summary: 'Get exchangeConnectors from deviceManagement',
    description: 'The list of Exchange Connectors configured by the tenant.',
  })
  .input(
    v.object({
      'deviceManagementExchangeConnector-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/exchangeConnectors/{deviceManagementExchangeConnector-id}',
    tags: ['deviceManagement.deviceManagementExchangeConnector'],
    summary: 'Delete navigation property exchangeConnectors for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'deviceManagementExchangeConnector-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/exchangeConnectors/{deviceManagementExchangeConnector-id}',
    tags: ['deviceManagement.deviceManagementExchangeConnector'],
    summary: 'Update the navigation property exchangeConnectors in deviceManagement',
  })
  .input(v.object({ 'deviceManagementExchangeConnector-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementExchangeConnectorsDeviceManagementExchangeConnectorIdMicrosoftGraphSync =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/exchangeConnectors/{deviceManagementExchangeConnector-id}/microsoft.graph.sync',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action sync',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'deviceManagementExchangeConnector-id': v.string(),
        syncType: v.optional(MicrosoftGraphDeviceManagementExchangeConnectorSyncTypeSchema),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementImportedWindowsAutopilotDeviceIdentities = os
  .route({
    method: 'GET',
    path: '/deviceManagement/importedWindowsAutopilotDeviceIdentities',
    tags: ['deviceManagement.importedWindowsAutopilotDeviceIdentity'],
    summary: 'Get importedWindowsAutopilotDeviceIdentities from deviceManagement',
    description: 'Collection of imported Windows autopilot devices.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementImportedWindowsAutopilotDeviceIdentities = os
  .route({
    method: 'POST',
    path: '/deviceManagement/importedWindowsAutopilotDeviceIdentities',
    tags: ['deviceManagement.importedWindowsAutopilotDeviceIdentity'],
    summary:
      'Create new navigation property to importedWindowsAutopilotDeviceIdentities for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphImportedWindowsAutopilotDeviceIdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementImportedWindowsAutopilotDeviceIdentitiesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/importedWindowsAutopilotDeviceIdentities/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementImportedWindowsAutopilotDeviceIdentitiesMicrosoftGraphImport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/importedWindowsAutopilotDeviceIdentities/microsoft.graph.import',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action import',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/importedWindowsAutopilotDeviceIdentities/{importedWindowsAutopilotDeviceIdentity-id}',
      tags: ['deviceManagement.importedWindowsAutopilotDeviceIdentity'],
      summary: 'Get importedWindowsAutopilotDeviceIdentities from deviceManagement',
      description: 'Collection of imported Windows autopilot devices.',
    })
    .input(
      v.object({
        'importedWindowsAutopilotDeviceIdentity-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/importedWindowsAutopilotDeviceIdentities/{importedWindowsAutopilotDeviceIdentity-id}',
      tags: ['deviceManagement.importedWindowsAutopilotDeviceIdentity'],
      summary:
        'Delete navigation property importedWindowsAutopilotDeviceIdentities for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'importedWindowsAutopilotDeviceIdentity-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementImportedWindowsAutopilotDeviceIdentitiesImportedWindowsAutopilotDeviceIdentityId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/importedWindowsAutopilotDeviceIdentities/{importedWindowsAutopilotDeviceIdentity-id}',
      tags: ['deviceManagement.importedWindowsAutopilotDeviceIdentity'],
      summary:
        'Update the navigation property importedWindowsAutopilotDeviceIdentities in deviceManagement',
    })
    .input(v.object({ 'importedWindowsAutopilotDeviceIdentity-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementIosUpdateStatuses = os
  .route({
    method: 'GET',
    path: '/deviceManagement/iosUpdateStatuses',
    tags: ['deviceManagement.iosUpdateDeviceStatus'],
    summary: 'Get iosUpdateStatuses from deviceManagement',
    description: 'The IOS software update installation statuses for this account.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementIosUpdateStatuses = os
  .route({
    method: 'POST',
    path: '/deviceManagement/iosUpdateStatuses',
    tags: ['deviceManagement.iosUpdateDeviceStatus'],
    summary: 'Create new navigation property to iosUpdateStatuses for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphIosUpdateDeviceStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementIosUpdateStatusesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/iosUpdateStatuses/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/iosUpdateStatuses/{iosUpdateDeviceStatus-id}',
    tags: ['deviceManagement.iosUpdateDeviceStatus'],
    summary: 'Get iosUpdateStatuses from deviceManagement',
    description: 'The IOS software update installation statuses for this account.',
  })
  .input(
    v.object({
      'iosUpdateDeviceStatus-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/iosUpdateStatuses/{iosUpdateDeviceStatus-id}',
    tags: ['deviceManagement.iosUpdateDeviceStatus'],
    summary: 'Delete navigation property iosUpdateStatuses for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'iosUpdateDeviceStatus-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementIosUpdateStatusesIosUpdateDeviceStatusId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/iosUpdateStatuses/{iosUpdateDeviceStatus-id}',
    tags: ['deviceManagement.iosUpdateDeviceStatus'],
    summary: 'Update the navigation property iosUpdateStatuses in deviceManagement',
  })
  .input(v.object({ 'iosUpdateDeviceStatus-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDeviceOverview = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDeviceOverview',
    tags: ['deviceManagement.managedDeviceOverview'],
    summary: 'Get managedDeviceOverview from deviceManagement',
    description: 'Device overview',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevices = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDevices',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Get managedDevices from deviceManagement',
    description: 'The list of managed devices.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevices = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Create new navigation property to managedDevices for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphManagedDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDevices/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesManagedDeviceId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDevices/{managedDevice-id}',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Get managedDevices from deviceManagement',
    description: 'The list of managed devices.',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementManagedDevicesManagedDeviceId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/managedDevices/{managedDevice-id}',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Delete navigation property managedDevices for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementManagedDevicesManagedDeviceId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/managedDevices/{managedDevice-id}',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Update the navigation property managedDevices in deviceManagement',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceCategory',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Get deviceCategory from deviceManagement',
    description: 'Device category',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'description', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceCategory',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Delete navigation property deviceCategory for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCategory = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceCategory',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Update the navigation property deviceCategory in deviceManagement',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Get deviceCompliancePolicyStates from deviceManagement',
    description: 'Device compliance policy states for this device.',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStates = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Create new navigation property to deviceCompliancePolicyStates for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}',
      tags: ['deviceManagement.managedDevice'],
      summary: 'Get deviceCompliancePolicyStates from deviceManagement',
      description: 'Device compliance policy states for this device.',
    })
    .input(
      v.object({
        'managedDevice-id': v.string(),
        'deviceCompliancePolicyState-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}',
      tags: ['deviceManagement.managedDevice'],
      summary: 'Delete navigation property deviceCompliancePolicyStates for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ 'managedDevice-id': v.string(), 'deviceCompliancePolicyState-id': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementManagedDevicesManagedDeviceIdDeviceCompliancePolicyStatesDeviceCompliancePolicyStateId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceCompliancePolicyStates/{deviceCompliancePolicyState-id}',
      tags: ['deviceManagement.managedDevice'],
      summary: 'Update the navigation property deviceCompliancePolicyStates in deviceManagement',
    })
    .input(
      v.object({ 'managedDevice-id': v.string(), 'deviceCompliancePolicyState-id': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Get deviceConfigurationStates from deviceManagement',
    description: 'Device configuration states for this device.',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStates = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Create new navigation property to deviceConfigurationStates for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}',
      tags: ['deviceManagement.managedDevice'],
      summary: 'Get deviceConfigurationStates from deviceManagement',
      description: 'Device configuration states for this device.',
    })
    .input(
      v.object({
        'managedDevice-id': v.string(),
        'deviceConfigurationState-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}',
      tags: ['deviceManagement.managedDevice'],
      summary: 'Delete navigation property deviceConfigurationStates for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'managedDevice-id': v.string(), 'deviceConfigurationState-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementManagedDevicesManagedDeviceIdDeviceConfigurationStatesDeviceConfigurationStateId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/deviceConfigurationStates/{deviceConfigurationState-id}',
      tags: ['deviceManagement.managedDevice'],
      summary: 'Update the navigation property deviceConfigurationStates in deviceManagement',
    })
    .input(v.object({ 'managedDevice-id': v.string(), 'deviceConfigurationState-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphBypassActivationLock =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.bypassActivationLock',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action bypassActivationLock',
      description: 'Bypass activation lock',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'managedDevice-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphCleanWindowsDevice = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.cleanWindowsDevice',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action cleanWindowsDevice',
    description: 'Clean Windows device',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      keepUserData: v.optional(v.optional(v.boolean(), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDeleteUserFromSharedAppleDevice =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.deleteUserFromSharedAppleDevice',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action deleteUserFromSharedAppleDevice',
      description: 'Delete user from shared Apple device',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'managedDevice-id': v.string(),
        userPrincipalName: v.optional(v.nullable(v.string())),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphDisableLostMode = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.disableLostMode',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action disableLostMode',
    description: 'Disable lost mode',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLocateDevice = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.locateDevice',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action locateDevice',
    description: 'Locate a device',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphLogoutSharedAppleDeviceActiveUser =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.logoutSharedAppleDeviceActiveUser',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action logoutSharedAppleDeviceActiveUser',
      description: 'Logout shared Apple device active user',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'managedDevice-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRebootNow = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.rebootNow',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action rebootNow',
    description: 'Reboot device',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRecoverPasscode = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.recoverPasscode',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action recoverPasscode',
    description: 'Recover passcode',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRemoteLock = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.remoteLock',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action remoteLock',
    description: 'Remote lock',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRequestRemoteAssistance =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.requestRemoteAssistance',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action requestRemoteAssistance',
      description: 'Request remote assistance',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'managedDevice-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphResetPasscode = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.resetPasscode',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action resetPasscode',
    description: 'Reset passcode',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphRetire = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.retire',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action retire',
    description: 'Retire a device',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphShutDown = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.shutDown',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action shutDown',
    description: 'Shut down device',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphSyncDevice = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.syncDevice',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action syncDevice',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'managedDevice-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphUpdateWindowsDeviceAccount =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.updateWindowsDeviceAccount',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action updateWindowsDeviceAccount',
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderScan = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.windowsDefenderScan',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action windowsDefenderScan',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      quickScan: v.optional(v.optional(v.boolean(), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWindowsDefenderUpdateSignatures =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.windowsDefenderUpdateSignatures',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action windowsDefenderUpdateSignatures',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'managedDevice-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementManagedDevicesManagedDeviceIdMicrosoftGraphWipe = os
  .route({
    method: 'POST',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/microsoft.graph.wipe',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action wipe',
    description: 'Wipe a device',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      keepEnrollmentData: v.optional(v.optional(v.nullable(v.boolean()), false)),
      keepUserData: v.optional(v.optional(v.nullable(v.boolean()), false)),
      macOsUnlockCode: v.optional(v.nullable(v.string())),
      persistEsimDataPlan: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementManagedDevicesManagedDeviceIdUsers = os
  .route({
    method: 'GET',
    path: '/deviceManagement/managedDevices/{managedDevice-id}/users',
    tags: ['deviceManagement.managedDevice'],
    summary: 'Get users from deviceManagement',
    description: 'The primary users associated with the managed device.',
  })
  .input(
    v.object({
      'managedDevice-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementMicrosoftGraphGetEffectivePermissionsScopeScope = os
  .route({
    method: 'GET',
    path: "/deviceManagement/microsoft.graph.getEffectivePermissions(scope='{scope}')",
    tags: ['deviceManagement.Functions'],
    summary: 'Invoke function getEffectivePermissions',
    description: 'Retrieves the effective permissions of the currently authenticated user',
  })
  .input(
    v.object({
      scope: v.nullable(v.string()),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementMicrosoftGraphVerifyWindowsEnrollmentAutoDiscoveryDomainNameDomainName =
  os
    .route({
      method: 'GET',
      path: "/deviceManagement/microsoft.graph.verifyWindowsEnrollmentAutoDiscovery(domainName='{domainName}')",
      tags: ['deviceManagement.Functions'],
      summary: 'Invoke function verifyWindowsEnrollmentAutoDiscovery',
    })
    .input(v.object({ domainName: v.nullable(v.string()) }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementMobileThreatDefenseConnectors = os
  .route({
    method: 'GET',
    path: '/deviceManagement/mobileThreatDefenseConnectors',
    tags: ['deviceManagement.mobileThreatDefenseConnector'],
    summary: 'Get mobileThreatDefenseConnectors from deviceManagement',
    description: 'The list of Mobile threat Defense connectors configured by the tenant.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementMobileThreatDefenseConnectors = os
  .route({
    method: 'POST',
    path: '/deviceManagement/mobileThreatDefenseConnectors',
    tags: ['deviceManagement.mobileThreatDefenseConnector'],
    summary: 'Create new navigation property to mobileThreatDefenseConnectors for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphMobileThreatDefenseConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementMobileThreatDefenseConnectorsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/mobileThreatDefenseConnectors/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/mobileThreatDefenseConnectors/{mobileThreatDefenseConnector-id}',
    tags: ['deviceManagement.mobileThreatDefenseConnector'],
    summary: 'Get mobileThreatDefenseConnectors from deviceManagement',
    description: 'The list of Mobile threat Defense connectors configured by the tenant.',
  })
  .input(
    v.object({
      'mobileThreatDefenseConnector-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/mobileThreatDefenseConnectors/{mobileThreatDefenseConnector-id}',
    tags: ['deviceManagement.mobileThreatDefenseConnector'],
    summary: 'Delete navigation property mobileThreatDefenseConnectors for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'mobileThreatDefenseConnector-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementMobileThreatDefenseConnectorsMobileThreatDefenseConnectorId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/mobileThreatDefenseConnectors/{mobileThreatDefenseConnector-id}',
    tags: ['deviceManagement.mobileThreatDefenseConnector'],
    summary: 'Update the navigation property mobileThreatDefenseConnectors in deviceManagement',
  })
  .input(v.object({ 'mobileThreatDefenseConnector-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementNotificationMessageTemplates = os
  .route({
    method: 'GET',
    path: '/deviceManagement/notificationMessageTemplates',
    tags: ['deviceManagement.notificationMessageTemplate'],
    summary: 'Get notificationMessageTemplates from deviceManagement',
    description: 'The Notification Message Templates.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'localizedNotificationMessages'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementNotificationMessageTemplates = os
  .route({
    method: 'POST',
    path: '/deviceManagement/notificationMessageTemplates',
    tags: ['deviceManagement.notificationMessageTemplate'],
    summary: 'Create new navigation property to notificationMessageTemplates for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphNotificationMessageTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementNotificationMessageTemplatesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/notificationMessageTemplates/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}',
    tags: ['deviceManagement.notificationMessageTemplate'],
    summary: 'Get notificationMessageTemplates from deviceManagement',
    description: 'The Notification Message Templates.',
  })
  .input(
    v.object({
      'notificationMessageTemplate-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'localizedNotificationMessages'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}',
    tags: ['deviceManagement.notificationMessageTemplate'],
    summary: 'Delete navigation property notificationMessageTemplates for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'notificationMessageTemplate-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}',
    tags: ['deviceManagement.notificationMessageTemplate'],
    summary: 'Update the navigation property notificationMessageTemplates in deviceManagement',
  })
  .input(v.object({ 'notificationMessageTemplate-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessages =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}/localizedNotificationMessages',
      tags: ['deviceManagement.notificationMessageTemplate'],
      summary: 'Get localizedNotificationMessages from deviceManagement',
      description: 'The list of localized messages for this Notification Message Template.',
    })
    .input(
      v.object({
        'notificationMessageTemplate-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessages =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}/localizedNotificationMessages',
      tags: ['deviceManagement.notificationMessageTemplate'],
      summary:
        'Create new navigation property to localizedNotificationMessages for deviceManagement',
      successStatus: 201,
    })
    .input(v.object({ 'notificationMessageTemplate-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesCount =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}/localizedNotificationMessages/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'notificationMessageTemplate-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}/localizedNotificationMessages/{localizedNotificationMessage-id}',
      tags: ['deviceManagement.notificationMessageTemplate'],
      summary: 'Get localizedNotificationMessages from deviceManagement',
      description: 'The list of localized messages for this Notification Message Template.',
    })
    .input(
      v.object({
        'notificationMessageTemplate-id': v.string(),
        'localizedNotificationMessage-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}/localizedNotificationMessages/{localizedNotificationMessage-id}',
      tags: ['deviceManagement.notificationMessageTemplate'],
      summary: 'Delete navigation property localizedNotificationMessages for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'notificationMessageTemplate-id': v.string(),
        'localizedNotificationMessage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdLocalizedNotificationMessagesLocalizedNotificationMessageId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}/localizedNotificationMessages/{localizedNotificationMessage-id}',
      tags: ['deviceManagement.notificationMessageTemplate'],
      summary: 'Update the navigation property localizedNotificationMessages in deviceManagement',
    })
    .input(
      v.object({
        'notificationMessageTemplate-id': v.string(),
        'localizedNotificationMessage-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementNotificationMessageTemplatesNotificationMessageTemplateIdMicrosoftGraphSendTestMessage =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/notificationMessageTemplates/{notificationMessageTemplate-id}/microsoft.graph.sendTestMessage',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action sendTestMessage',
      description:
        'Sends test message using the specified notificationMessageTemplate in the default locale',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'notificationMessageTemplate-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRemoteAssistancePartners = os
  .route({
    method: 'GET',
    path: '/deviceManagement/remoteAssistancePartners',
    tags: ['deviceManagement.remoteAssistancePartner'],
    summary: 'Get remoteAssistancePartners from deviceManagement',
    description: 'The remote assist partners.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementRemoteAssistancePartners = os
  .route({
    method: 'POST',
    path: '/deviceManagement/remoteAssistancePartners',
    tags: ['deviceManagement.remoteAssistancePartner'],
    summary: 'Create new navigation property to remoteAssistancePartners for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphRemoteAssistancePartnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRemoteAssistancePartnersCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/remoteAssistancePartners/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/remoteAssistancePartners/{remoteAssistancePartner-id}',
    tags: ['deviceManagement.remoteAssistancePartner'],
    summary: 'Get remoteAssistancePartners from deviceManagement',
    description: 'The remote assist partners.',
  })
  .input(
    v.object({
      'remoteAssistancePartner-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/remoteAssistancePartners/{remoteAssistancePartner-id}',
    tags: ['deviceManagement.remoteAssistancePartner'],
    summary: 'Delete navigation property remoteAssistancePartners for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'remoteAssistancePartner-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/remoteAssistancePartners/{remoteAssistancePartner-id}',
    tags: ['deviceManagement.remoteAssistancePartner'],
    summary: 'Update the navigation property remoteAssistancePartners in deviceManagement',
  })
  .input(v.object({ 'remoteAssistancePartner-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphBeginOnboarding =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/remoteAssistancePartners/{remoteAssistancePartner-id}/microsoft.graph.beginOnboarding',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action beginOnboarding',
      description:
        'A request to start onboarding.  Must be coupled with the appropriate TeamViewer account information',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'remoteAssistancePartner-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementRemoteAssistancePartnersRemoteAssistancePartnerIdMicrosoftGraphDisconnect =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/remoteAssistancePartners/{remoteAssistancePartner-id}/microsoft.graph.disconnect',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action disconnect',
      description: 'A request to remove the active TeamViewer connector',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'remoteAssistancePartner-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementReports = os
  .route({
    method: 'GET',
    path: '/deviceManagement/reports',
    tags: ['deviceManagement.deviceManagementReports'],
    summary: 'Get reports from deviceManagement',
    description: 'Reports singleton',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'exportJobs'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'exportJobs'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementReports = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/reports',
    tags: ['deviceManagement.deviceManagementReports'],
    summary: 'Delete navigation property reports for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementReports = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/reports',
    tags: ['deviceManagement.deviceManagementReports'],
    summary: 'Update the navigation property reports in deviceManagement',
  })
  .input(MicrosoftGraphDeviceManagementReportsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementReportsExportJobs = os
  .route({
    method: 'GET',
    path: '/deviceManagement/reports/exportJobs',
    tags: ['deviceManagement.deviceManagementReports'],
    summary: 'Get exportJobs from deviceManagement',
    description: 'Entity representing a job to export a report',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsExportJobs = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/exportJobs',
    tags: ['deviceManagement.deviceManagementReports'],
    summary: 'Create new navigation property to exportJobs for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceManagementExportJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementReportsExportJobsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/reports/exportJobs/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementReportsExportJobsDeviceManagementExportJobId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/reports/exportJobs/{deviceManagementExportJob-id}',
    tags: ['deviceManagement.deviceManagementReports'],
    summary: 'Get exportJobs from deviceManagement',
    description: 'Entity representing a job to export a report',
  })
  .input(
    v.object({
      'deviceManagementExportJob-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementReportsExportJobsDeviceManagementExportJobId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/reports/exportJobs/{deviceManagementExportJob-id}',
    tags: ['deviceManagement.deviceManagementReports'],
    summary: 'Delete navigation property exportJobs for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'deviceManagementExportJob-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementReportsExportJobsDeviceManagementExportJobId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/reports/exportJobs/{deviceManagementExportJob-id}',
    tags: ['deviceManagement.deviceManagementReports'],
    summary: 'Update the navigation property exportJobs in deviceManagement',
  })
  .input(v.object({ 'deviceManagementExportJob-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetCachedReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getCachedReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getCachedReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetCompliancePolicyNonComplianceReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getCompliancePolicyNonComplianceReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getCompliancePolicyNonComplianceReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetCompliancePolicyNonComplianceSummaryReport =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/reports/microsoft.graph.getCompliancePolicyNonComplianceSummaryReport',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action getCompliancePolicyNonComplianceSummaryReport',
      successStatus: 201,
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetComplianceSettingNonComplianceReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getComplianceSettingNonComplianceReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getComplianceSettingNonComplianceReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetConfigurationPolicyNonComplianceReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getConfigurationPolicyNonComplianceReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getConfigurationPolicyNonComplianceReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetConfigurationPolicyNonComplianceSummaryReport =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/reports/microsoft.graph.getConfigurationPolicyNonComplianceSummaryReport',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action getConfigurationPolicyNonComplianceSummaryReport',
      successStatus: 201,
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetConfigurationSettingNonComplianceReport =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/reports/microsoft.graph.getConfigurationSettingNonComplianceReport',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action getConfigurationSettingNonComplianceReport',
      successStatus: 201,
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetDeviceManagementIntentPerSettingContributingProfiles =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/reports/microsoft.graph.getDeviceManagementIntentPerSettingContributingProfiles',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action getDeviceManagementIntentPerSettingContributingProfiles',
      successStatus: 201,
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetDeviceManagementIntentSettingsReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getDeviceManagementIntentSettingsReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getDeviceManagementIntentSettingsReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetDeviceNonComplianceReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getDeviceNonComplianceReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getDeviceNonComplianceReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetDevicesWithoutCompliancePolicyReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getDevicesWithoutCompliancePolicyReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getDevicesWithoutCompliancePolicyReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetHistoricalReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getHistoricalReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getHistoricalReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetNoncompliantDevicesAndSettingsReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getNoncompliantDevicesAndSettingsReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getNoncompliantDevicesAndSettingsReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceMetadata = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getPolicyNonComplianceMetadata',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getPolicyNonComplianceMetadata',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getPolicyNonComplianceReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getPolicyNonComplianceReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetPolicyNonComplianceSummaryReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getPolicyNonComplianceSummaryReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getPolicyNonComplianceSummaryReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetReportFilters = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getReportFilters',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getReportFilters',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementReportsMicrosoftGraphGetSettingNonComplianceReport = os
  .route({
    method: 'POST',
    path: '/deviceManagement/reports/microsoft.graph.getSettingNonComplianceReport',
    tags: ['deviceManagement.Actions'],
    summary: 'Invoke action getSettingNonComplianceReport',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementResourceOperations = os
  .route({
    method: 'GET',
    path: '/deviceManagement/resourceOperations',
    tags: ['deviceManagement.resourceOperation'],
    summary: 'Get resourceOperations from deviceManagement',
    description: 'The Resource Operations.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'actionName', 'description', 'resourceName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementResourceOperations = os
  .route({
    method: 'POST',
    path: '/deviceManagement/resourceOperations',
    tags: ['deviceManagement.resourceOperation'],
    summary: 'Create new navigation property to resourceOperations for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphResourceOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementResourceOperationsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/resourceOperations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementResourceOperationsResourceOperationId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/resourceOperations/{resourceOperation-id}',
    tags: ['deviceManagement.resourceOperation'],
    summary: 'Get resourceOperations from deviceManagement',
    description: 'The Resource Operations.',
  })
  .input(
    v.object({
      'resourceOperation-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'actionName', 'description', 'resourceName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementResourceOperationsResourceOperationId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/resourceOperations/{resourceOperation-id}',
    tags: ['deviceManagement.resourceOperation'],
    summary: 'Delete navigation property resourceOperations for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'resourceOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementResourceOperationsResourceOperationId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/resourceOperations/{resourceOperation-id}',
    tags: ['deviceManagement.resourceOperation'],
    summary: 'Update the navigation property resourceOperations in deviceManagement',
  })
  .input(v.object({ 'resourceOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleAssignments = os
  .route({
    method: 'GET',
    path: '/deviceManagement/roleAssignments',
    tags: ['deviceManagement.deviceAndAppManagementRoleAssignment'],
    summary: 'Get roleAssignments from deviceManagement',
    description: 'The Role Assignments.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementRoleAssignments = os
  .route({
    method: 'POST',
    path: '/deviceManagement/roleAssignments',
    tags: ['deviceManagement.deviceAndAppManagementRoleAssignment'],
    summary: 'Create new navigation property to roleAssignments for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceAndAppManagementRoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/roleAssignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/roleAssignments/{deviceAndAppManagementRoleAssignment-id}',
    tags: ['deviceManagement.deviceAndAppManagementRoleAssignment'],
    summary: 'Get roleAssignments from deviceManagement',
    description: 'The Role Assignments.',
  })
  .input(
    v.object({
      'deviceAndAppManagementRoleAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/roleAssignments/{deviceAndAppManagementRoleAssignment-id}',
    tags: ['deviceManagement.deviceAndAppManagementRoleAssignment'],
    summary: 'Delete navigation property roleAssignments for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'deviceAndAppManagementRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementRoleAssignmentsDeviceAndAppManagementRoleAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/roleAssignments/{deviceAndAppManagementRoleAssignment-id}',
    tags: ['deviceManagement.deviceAndAppManagementRoleAssignment'],
    summary: 'Update the navigation property roleAssignments in deviceManagement',
  })
  .input(v.object({ 'deviceAndAppManagementRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleDefinitions = os
  .route({
    method: 'GET',
    path: '/deviceManagement/roleDefinitions',
    tags: ['deviceManagement.roleDefinition'],
    summary: 'Get roleDefinitions from deviceManagement',
    description: 'The Role Definitions.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'roleAssignments'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementRoleDefinitions = os
  .route({
    method: 'POST',
    path: '/deviceManagement/roleDefinitions',
    tags: ['deviceManagement.roleDefinition'],
    summary: 'Create new navigation property to roleDefinitions for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphRoleDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleDefinitionsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/roleDefinitions/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleDefinitionsRoleDefinitionId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/roleDefinitions/{roleDefinition-id}',
    tags: ['deviceManagement.roleDefinition'],
    summary: 'Get roleDefinitions from deviceManagement',
    description: 'The Role Definitions.',
  })
  .input(
    v.object({
      'roleDefinition-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'roleAssignments'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementRoleDefinitionsRoleDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/roleDefinitions/{roleDefinition-id}',
    tags: ['deviceManagement.roleDefinition'],
    summary: 'Delete navigation property roleDefinitions for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'roleDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementRoleDefinitionsRoleDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/roleDefinitions/{roleDefinition-id}',
    tags: ['deviceManagement.roleDefinition'],
    summary: 'Update the navigation property roleDefinitions in deviceManagement',
  })
  .input(v.object({ 'roleDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments = os
  .route({
    method: 'GET',
    path: '/deviceManagement/roleDefinitions/{roleDefinition-id}/roleAssignments',
    tags: ['deviceManagement.roleDefinition'],
    summary: 'Get roleAssignments from deviceManagement',
    description: 'List of Role assignments for this role definition.',
  })
  .input(
    v.object({
      'roleDefinition-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'description', 'displayName', 'resourceScopes', 'roleDefinition']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignments = os
  .route({
    method: 'POST',
    path: '/deviceManagement/roleDefinitions/{roleDefinition-id}/roleAssignments',
    tags: ['deviceManagement.roleDefinition'],
    summary: 'Create new navigation property to roleAssignments for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'roleDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/roleDefinitions/{roleDefinition-id}/roleAssignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'roleDefinition-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/roleDefinitions/{roleDefinition-id}/roleAssignments/{roleAssignment-id}',
    tags: ['deviceManagement.roleDefinition'],
    summary: 'Get roleAssignments from deviceManagement',
    description: 'List of Role assignments for this role definition.',
  })
  .input(
    v.object({
      'roleDefinition-id': v.string(),
      'roleAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'description', 'displayName', 'resourceScopes', 'roleDefinition']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/roleDefinitions/{roleDefinition-id}/roleAssignments/{roleAssignment-id}',
      tags: ['deviceManagement.roleDefinition'],
      summary: 'Delete navigation property roleAssignments for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'roleDefinition-id': v.string(), 'roleAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/roleDefinitions/{roleDefinition-id}/roleAssignments/{roleAssignment-id}',
      tags: ['deviceManagement.roleDefinition'],
      summary: 'Update the navigation property roleAssignments in deviceManagement',
    })
    .input(v.object({ 'roleDefinition-id': v.string(), 'roleAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementRoleDefinitionsRoleDefinitionIdRoleAssignmentsRoleAssignmentIdRoleDefinition =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/roleDefinitions/{roleDefinition-id}/roleAssignments/{roleAssignment-id}/roleDefinition',
      tags: ['deviceManagement.roleDefinition'],
      summary: 'Get roleDefinition from deviceManagement',
      description: 'Role definition this assignment is part of.',
    })
    .input(
      v.object({
        'roleDefinition-id': v.string(),
        'roleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'roleAssignments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementSoftwareUpdateStatusSummary = os
  .route({
    method: 'GET',
    path: '/deviceManagement/softwareUpdateStatusSummary',
    tags: ['deviceManagement.softwareUpdateStatusSummary'],
    summary: 'Get softwareUpdateStatusSummary from deviceManagement',
    description: 'The software update status summary.',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTelecomExpenseManagementPartners = os
  .route({
    method: 'GET',
    path: '/deviceManagement/telecomExpenseManagementPartners',
    tags: ['deviceManagement.telecomExpenseManagementPartner'],
    summary: 'Get telecomExpenseManagementPartners from deviceManagement',
    description: 'The telecom expense management partners.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementTelecomExpenseManagementPartners = os
  .route({
    method: 'POST',
    path: '/deviceManagement/telecomExpenseManagementPartners',
    tags: ['deviceManagement.telecomExpenseManagementPartner'],
    summary:
      'Create new navigation property to telecomExpenseManagementPartners for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphTelecomExpenseManagementPartnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTelecomExpenseManagementPartnersCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/telecomExpenseManagementPartners/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/telecomExpenseManagementPartners/{telecomExpenseManagementPartner-id}',
      tags: ['deviceManagement.telecomExpenseManagementPartner'],
      summary: 'Get telecomExpenseManagementPartners from deviceManagement',
      description: 'The telecom expense management partners.',
    })
    .input(
      v.object({
        'telecomExpenseManagementPartner-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/telecomExpenseManagementPartners/{telecomExpenseManagementPartner-id}',
      tags: ['deviceManagement.telecomExpenseManagementPartner'],
      summary: 'Delete navigation property telecomExpenseManagementPartners for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'telecomExpenseManagementPartner-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementTelecomExpenseManagementPartnersTelecomExpenseManagementPartnerId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/telecomExpenseManagementPartners/{telecomExpenseManagementPartner-id}',
      tags: ['deviceManagement.telecomExpenseManagementPartner'],
      summary:
        'Update the navigation property telecomExpenseManagementPartners in deviceManagement',
    })
    .input(v.object({ 'telecomExpenseManagementPartner-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditions = os
  .route({
    method: 'GET',
    path: '/deviceManagement/termsAndConditions',
    tags: ['deviceManagement.termsAndConditions'],
    summary: 'Get termsAndConditions from deviceManagement',
    description: 'The terms and conditions associated with device management of the company.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'acceptanceStatuses', 'assignments'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementTermsAndConditions = os
  .route({
    method: 'POST',
    path: '/deviceManagement/termsAndConditions',
    tags: ['deviceManagement.termsAndConditions'],
    summary: 'Create new navigation property to termsAndConditions for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphTermsAndConditionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditionsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/termsAndConditions/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditionsTermsAndConditionsId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}',
    tags: ['deviceManagement.termsAndConditions'],
    summary: 'Get termsAndConditions from deviceManagement',
    description: 'The terms and conditions associated with device management of the company.',
  })
  .input(
    v.object({
      'termsAndConditions-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'acceptanceStatuses', 'assignments'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementTermsAndConditionsTermsAndConditionsId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}',
    tags: ['deviceManagement.termsAndConditions'],
    summary: 'Delete navigation property termsAndConditions for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'termsAndConditions-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementTermsAndConditionsTermsAndConditionsId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}',
    tags: ['deviceManagement.termsAndConditions'],
    summary: 'Update the navigation property termsAndConditions in deviceManagement',
  })
  .input(v.object({ 'termsAndConditions-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses = os
  .route({
    method: 'GET',
    path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/acceptanceStatuses',
    tags: ['deviceManagement.termsAndConditions'],
    summary: 'Get acceptanceStatuses from deviceManagement',
    description: 'The list of acceptance statuses for this T&C policy.',
  })
  .input(
    v.object({
      'termsAndConditions-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'termsAndConditions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatuses = os
  .route({
    method: 'POST',
    path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/acceptanceStatuses',
    tags: ['deviceManagement.termsAndConditions'],
    summary: 'Create new navigation property to acceptanceStatuses for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'termsAndConditions-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/acceptanceStatuses/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'termsAndConditions-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/acceptanceStatuses/{termsAndConditionsAcceptanceStatus-id}',
      tags: ['deviceManagement.termsAndConditions'],
      summary: 'Get acceptanceStatuses from deviceManagement',
      description: 'The list of acceptance statuses for this T&C policy.',
    })
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        'termsAndConditionsAcceptanceStatus-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'termsAndConditions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/acceptanceStatuses/{termsAndConditionsAcceptanceStatus-id}',
      tags: ['deviceManagement.termsAndConditions'],
      summary: 'Delete navigation property acceptanceStatuses for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        'termsAndConditionsAcceptanceStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/acceptanceStatuses/{termsAndConditionsAcceptanceStatus-id}',
      tags: ['deviceManagement.termsAndConditions'],
      summary: 'Update the navigation property acceptanceStatuses in deviceManagement',
    })
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        'termsAndConditionsAcceptanceStatus-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditionsTermsAndConditionsIdAcceptanceStatusesTermsAndConditionsAcceptanceStatusIdTermsAndConditions =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/acceptanceStatuses/{termsAndConditionsAcceptanceStatus-id}/termsAndConditions',
      tags: ['deviceManagement.termsAndConditions'],
      summary: 'Get termsAndConditions from deviceManagement',
      description: 'Navigation link to the terms and conditions that are assigned.',
    })
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        'termsAndConditionsAcceptanceStatus-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'acceptanceStatuses', 'assignments'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments = os
  .route({
    method: 'GET',
    path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/assignments',
    tags: ['deviceManagement.termsAndConditions'],
    summary: 'Get assignments from deviceManagement',
    description: 'The list of assignments for this T&C policy.',
  })
  .input(
    v.object({
      'termsAndConditions-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'target', 'target desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'target'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignments = os
  .route({
    method: 'POST',
    path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/assignments',
    tags: ['deviceManagement.termsAndConditions'],
    summary: 'Create new navigation property to assignments for deviceManagement',
    successStatus: 201,
  })
  .input(v.object({ 'termsAndConditions-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/assignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'termsAndConditions-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/assignments/{termsAndConditionsAssignment-id}',
      tags: ['deviceManagement.termsAndConditions'],
      summary: 'Get assignments from deviceManagement',
      description: 'The list of assignments for this T&C policy.',
    })
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        'termsAndConditionsAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'target'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/assignments/{termsAndConditionsAssignment-id}',
      tags: ['deviceManagement.termsAndConditions'],
      summary: 'Delete navigation property assignments for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        'termsAndConditionsAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementTermsAndConditionsTermsAndConditionsIdAssignmentsTermsAndConditionsAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/termsAndConditions/{termsAndConditions-id}/assignments/{termsAndConditionsAssignment-id}',
      tags: ['deviceManagement.termsAndConditions'],
      summary: 'Update the navigation property assignments in deviceManagement',
    })
    .input(
      v.object({
        'termsAndConditions-id': v.string(),
        'termsAndConditionsAssignment-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTroubleshootingEvents = os
  .route({
    method: 'GET',
    path: '/deviceManagement/troubleshootingEvents',
    tags: ['deviceManagement.deviceManagementTroubleshootingEvent'],
    summary: 'Get troubleshootingEvents from deviceManagement',
    description: 'The list of troubleshooting events for the tenant.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'correlationId', 'eventDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementTroubleshootingEvents = os
  .route({
    method: 'POST',
    path: '/deviceManagement/troubleshootingEvents',
    tags: ['deviceManagement.deviceManagementTroubleshootingEvent'],
    summary: 'Create new navigation property to troubleshootingEvents for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceManagementTroubleshootingEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTroubleshootingEventsCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/troubleshootingEvents/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId = os
  .route({
    method: 'GET',
    path: '/deviceManagement/troubleshootingEvents/{deviceManagementTroubleshootingEvent-id}',
    tags: ['deviceManagement.deviceManagementTroubleshootingEvent'],
    summary: 'Get troubleshootingEvents from deviceManagement',
    description: 'The list of troubleshooting events for the tenant.',
  })
  .input(
    v.object({
      'deviceManagementTroubleshootingEvent-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'correlationId', 'eventDateTime'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId = os
  .route({
    method: 'DELETE',
    path: '/deviceManagement/troubleshootingEvents/{deviceManagementTroubleshootingEvent-id}',
    tags: ['deviceManagement.deviceManagementTroubleshootingEvent'],
    summary: 'Delete navigation property troubleshootingEvents for deviceManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'deviceManagementTroubleshootingEvent-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementTroubleshootingEventsDeviceManagementTroubleshootingEventId = os
  .route({
    method: 'PATCH',
    path: '/deviceManagement/troubleshootingEvents/{deviceManagementTroubleshootingEvent-id}',
    tags: ['deviceManagement.deviceManagementTroubleshootingEvent'],
    summary: 'Update the navigation property troubleshootingEvents in deviceManagement',
  })
  .input(v.object({ 'deviceManagementTroubleshootingEvent-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementWindowsAutopilotDeviceIdentities = os
  .route({
    method: 'GET',
    path: '/deviceManagement/windowsAutopilotDeviceIdentities',
    tags: ['deviceManagement.windowsAutopilotDeviceIdentity'],
    summary: 'Get windowsAutopilotDeviceIdentities from deviceManagement',
    description: 'The Windows autopilot device identities contained collection.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementWindowsAutopilotDeviceIdentities = os
  .route({
    method: 'POST',
    path: '/deviceManagement/windowsAutopilotDeviceIdentities',
    tags: ['deviceManagement.windowsAutopilotDeviceIdentity'],
    summary:
      'Create new navigation property to windowsAutopilotDeviceIdentities for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphWindowsAutopilotDeviceIdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementWindowsAutopilotDeviceIdentitiesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/windowsAutopilotDeviceIdentities/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/windowsAutopilotDeviceIdentities/{windowsAutopilotDeviceIdentity-id}',
      tags: ['deviceManagement.windowsAutopilotDeviceIdentity'],
      summary: 'Get windowsAutopilotDeviceIdentities from deviceManagement',
      description: 'The Windows autopilot device identities contained collection.',
    })
    .input(
      v.object({
        'windowsAutopilotDeviceIdentity-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/windowsAutopilotDeviceIdentities/{windowsAutopilotDeviceIdentity-id}',
      tags: ['deviceManagement.windowsAutopilotDeviceIdentity'],
      summary: 'Delete navigation property windowsAutopilotDeviceIdentities for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'windowsAutopilotDeviceIdentity-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/windowsAutopilotDeviceIdentities/{windowsAutopilotDeviceIdentity-id}',
      tags: ['deviceManagement.windowsAutopilotDeviceIdentity'],
      summary:
        'Update the navigation property windowsAutopilotDeviceIdentities in deviceManagement',
    })
    .input(v.object({ 'windowsAutopilotDeviceIdentity-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphAssignUserToDevice =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/windowsAutopilotDeviceIdentities/{windowsAutopilotDeviceIdentity-id}/microsoft.graph.assignUserToDevice',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action assignUserToDevice',
      description: 'Assigns user to Autopilot devices.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'windowsAutopilotDeviceIdentity-id': v.string(),
        addressableUserName: v.optional(v.nullable(v.string())),
        userPrincipalName: v.optional(v.nullable(v.string())),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUnassignUserFromDevice =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/windowsAutopilotDeviceIdentities/{windowsAutopilotDeviceIdentity-id}/microsoft.graph.unassignUserFromDevice',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action unassignUserFromDevice',
      description: 'Unassigns the user from an Autopilot device.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'windowsAutopilotDeviceIdentity-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementWindowsAutopilotDeviceIdentitiesWindowsAutopilotDeviceIdentityIdMicrosoftGraphUpdateDeviceProperties =
  os
    .route({
      method: 'POST',
      path: '/deviceManagement/windowsAutopilotDeviceIdentities/{windowsAutopilotDeviceIdentity-id}/microsoft.graph.updateDeviceProperties',
      tags: ['deviceManagement.Actions'],
      summary: 'Invoke action updateDeviceProperties',
      description: 'Updates properties on Autopilot devices.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'windowsAutopilotDeviceIdentity-id': v.string(),
        addressableUserName: v.optional(v.nullable(v.string())),
        displayName: v.optional(v.nullable(v.string())),
        groupTag: v.optional(v.nullable(v.string())),
        userPrincipalName: v.optional(v.nullable(v.string())),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementWindowsInformationProtectionAppLearningSummaries = os
  .route({
    method: 'GET',
    path: '/deviceManagement/windowsInformationProtectionAppLearningSummaries',
    tags: ['deviceManagement.windowsInformationProtectionAppLearningSummary'],
    summary: 'Get windowsInformationProtectionAppLearningSummaries from deviceManagement',
    description: 'The windows information protection app learning summaries.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'applicationName', 'applicationType', 'deviceCount'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementWindowsInformationProtectionAppLearningSummaries = os
  .route({
    method: 'POST',
    path: '/deviceManagement/windowsInformationProtectionAppLearningSummaries',
    tags: ['deviceManagement.windowsInformationProtectionAppLearningSummary'],
    summary:
      'Create new navigation property to windowsInformationProtectionAppLearningSummaries for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphWindowsInformationProtectionAppLearningSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementWindowsInformationProtectionAppLearningSummariesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/windowsInformationProtectionAppLearningSummaries/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/windowsInformationProtectionAppLearningSummaries/{windowsInformationProtectionAppLearningSummary-id}',
      tags: ['deviceManagement.windowsInformationProtectionAppLearningSummary'],
      summary: 'Get windowsInformationProtectionAppLearningSummaries from deviceManagement',
      description: 'The windows information protection app learning summaries.',
    })
    .input(
      v.object({
        'windowsInformationProtectionAppLearningSummary-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'applicationName', 'applicationType', 'deviceCount'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/windowsInformationProtectionAppLearningSummaries/{windowsInformationProtectionAppLearningSummary-id}',
      tags: ['deviceManagement.windowsInformationProtectionAppLearningSummary'],
      summary:
        'Delete navigation property windowsInformationProtectionAppLearningSummaries for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'windowsInformationProtectionAppLearningSummary-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementWindowsInformationProtectionAppLearningSummariesWindowsInformationProtectionAppLearningSummaryId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/windowsInformationProtectionAppLearningSummaries/{windowsInformationProtectionAppLearningSummary-id}',
      tags: ['deviceManagement.windowsInformationProtectionAppLearningSummary'],
      summary:
        'Update the navigation property windowsInformationProtectionAppLearningSummaries in deviceManagement',
    })
    .input(v.object({ 'windowsInformationProtectionAppLearningSummary-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementWindowsInformationProtectionNetworkLearningSummaries = os
  .route({
    method: 'GET',
    path: '/deviceManagement/windowsInformationProtectionNetworkLearningSummaries',
    tags: ['deviceManagement.windowsInformationProtectionNetworkLearningSummary'],
    summary: 'Get windowsInformationProtectionNetworkLearningSummaries from deviceManagement',
    description: 'The windows information protection network learning summaries.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['id', 'id desc', 'deviceCount', 'deviceCount desc', 'url', 'url desc']),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'deviceCount', 'url'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeviceManagementWindowsInformationProtectionNetworkLearningSummaries = os
  .route({
    method: 'POST',
    path: '/deviceManagement/windowsInformationProtectionNetworkLearningSummaries',
    tags: ['deviceManagement.windowsInformationProtectionNetworkLearningSummary'],
    summary:
      'Create new navigation property to windowsInformationProtectionNetworkLearningSummaries for deviceManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphWindowsInformationProtectionNetworkLearningSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementWindowsInformationProtectionNetworkLearningSummariesCount = os
  .route({
    method: 'GET',
    path: '/deviceManagement/windowsInformationProtectionNetworkLearningSummaries/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId =
  os
    .route({
      method: 'GET',
      path: '/deviceManagement/windowsInformationProtectionNetworkLearningSummaries/{windowsInformationProtectionNetworkLearningSummary-id}',
      tags: ['deviceManagement.windowsInformationProtectionNetworkLearningSummary'],
      summary: 'Get windowsInformationProtectionNetworkLearningSummaries from deviceManagement',
      description: 'The windows information protection network learning summaries.',
    })
    .input(
      v.object({
        'windowsInformationProtectionNetworkLearningSummary-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'deviceCount', 'url'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId =
  os
    .route({
      method: 'DELETE',
      path: '/deviceManagement/windowsInformationProtectionNetworkLearningSummaries/{windowsInformationProtectionNetworkLearningSummary-id}',
      tags: ['deviceManagement.windowsInformationProtectionNetworkLearningSummary'],
      summary:
        'Delete navigation property windowsInformationProtectionNetworkLearningSummaries for deviceManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'windowsInformationProtectionNetworkLearningSummary-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeviceManagementWindowsInformationProtectionNetworkLearningSummariesWindowsInformationProtectionNetworkLearningSummaryId =
  os
    .route({
      method: 'PATCH',
      path: '/deviceManagement/windowsInformationProtectionNetworkLearningSummaries/{windowsInformationProtectionNetworkLearningSummary-id}',
      tags: ['deviceManagement.windowsInformationProtectionNetworkLearningSummary'],
      summary:
        'Update the navigation property windowsInformationProtectionNetworkLearningSummaries in deviceManagement',
    })
    .input(v.object({ 'windowsInformationProtectionNetworkLearningSummary-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
