import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAlertCollectionResponseSchema,
  MicrosoftGraphAlertSchema,
  MicrosoftGraphAttackSimulationRootSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphSecureScoreCollectionResponseSchema,
  MicrosoftGraphSecureScoreControlProfileCollectionResponseSchema,
  MicrosoftGraphSecureScoreControlProfileSchema,
  MicrosoftGraphSecureScoreSchema,
  MicrosoftGraphSecurityAdditionalDataOptionsSchema,
  MicrosoftGraphSecurityAlertCollectionResponseSchema,
  MicrosoftGraphSecurityAlertSchema,
  MicrosoftGraphSecurityCaseOperationCollectionResponseSchema,
  MicrosoftGraphSecurityCaseOperationSchema,
  MicrosoftGraphSecurityCasesRootSchema,
  MicrosoftGraphSecurityDataSourceCollectionResponseSchema,
  MicrosoftGraphSecurityDataSourceSchema,
  MicrosoftGraphSecurityEdiscoveryAddToReviewSetOperationSchema,
  MicrosoftGraphSecurityEdiscoveryCaseCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryCaseSchema,
  MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema,
  MicrosoftGraphSecurityEdiscoveryCustodianCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryCustodianSchema,
  MicrosoftGraphSecurityEdiscoveryEstimateOperationSchema,
  MicrosoftGraphSecurityEdiscoveryIndexOperationSchema,
  MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema,
  MicrosoftGraphSecurityEdiscoveryReviewSetCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryReviewSetQueryCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema,
  MicrosoftGraphSecurityEdiscoveryReviewSetSchema,
  MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
  MicrosoftGraphSecurityEdiscoverySearchCollectionResponseSchema,
  MicrosoftGraphSecurityEdiscoverySearchSchema,
  MicrosoftGraphSecurityHuntingQueryResultsSchema,
  MicrosoftGraphSecurityIncidentCollectionResponseSchema,
  MicrosoftGraphSecurityIncidentSchema,
  MicrosoftGraphSecurityPurgeAreasSchema,
  MicrosoftGraphSecurityPurgeTypeSchema,
  MicrosoftGraphSecuritySchema,
  MicrosoftGraphSecuritySiteSourceCollectionResponseSchema,
  MicrosoftGraphSecuritySiteSourceSchema,
  MicrosoftGraphSecurityUnifiedGroupSourceCollectionResponseSchema,
  MicrosoftGraphSecurityUnifiedGroupSourceSchema,
  MicrosoftGraphSecurityUserSourceCollectionResponseSchema,
  MicrosoftGraphSecurityUserSourceSchema,
  MicrosoftGraphSimulationAutomationCollectionResponseSchema,
  MicrosoftGraphSimulationAutomationRunCollectionResponseSchema,
  MicrosoftGraphSimulationAutomationRunSchema,
  MicrosoftGraphSimulationAutomationSchema,
  MicrosoftGraphSimulationCollectionResponseSchema,
  MicrosoftGraphSimulationSchema,
  MicrosoftGraphSiteSchema,
} from '../components'

const t = initTRPC.create()

export const securityRouter = t.router({
  getSecurity: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'cases',
              'alerts_v2',
              'incidents',
              'attackSimulation',
              'alerts',
              'secureScoreControlProfiles',
              'secureScores',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'cases',
              'alerts_v2',
              'incidents',
              'attackSimulation',
              'alerts',
              'secureScoreControlProfiles',
              'secureScores',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecuritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurity: t.procedure
    .input(MicrosoftGraphSecuritySchema)
    .output(MicrosoftGraphSecuritySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlerts: t.procedure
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
              'activityGroupName',
              'activityGroupName desc',
              'alertDetections',
              'alertDetections desc',
              'assignedTo',
              'assignedTo desc',
              'azureSubscriptionId',
              'azureSubscriptionId desc',
              'azureTenantId',
              'azureTenantId desc',
              'category',
              'category desc',
              'closedDateTime',
              'closedDateTime desc',
              'cloudAppStates',
              'cloudAppStates desc',
              'comments',
              'comments desc',
              'confidence',
              'confidence desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'detectionIds',
              'detectionIds desc',
              'eventDateTime',
              'eventDateTime desc',
              'feedback',
              'feedback desc',
              'fileStates',
              'fileStates desc',
              'historyStates',
              'historyStates desc',
              'hostStates',
              'hostStates desc',
              'incidentIds',
              'incidentIds desc',
              'investigationSecurityStates',
              'investigationSecurityStates desc',
              'lastEventDateTime',
              'lastEventDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'malwareStates',
              'malwareStates desc',
              'messageSecurityStates',
              'messageSecurityStates desc',
              'networkConnections',
              'networkConnections desc',
              'processes',
              'processes desc',
              'recommendedActions',
              'recommendedActions desc',
              'registryKeyStates',
              'registryKeyStates desc',
              'securityResources',
              'securityResources desc',
              'severity',
              'severity desc',
              'sourceMaterials',
              'sourceMaterials desc',
              'status',
              'status desc',
              'tags',
              'tags desc',
              'title',
              'title desc',
              'triggers',
              'triggers desc',
              'uriClickSecurityStates',
              'uriClickSecurityStates desc',
              'userStates',
              'userStates desc',
              'vendorInformation',
              'vendorInformation desc',
              'vulnerabilityStates',
              'vulnerabilityStates desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'activityGroupName',
              'alertDetections',
              'assignedTo',
              'azureSubscriptionId',
              'azureTenantId',
              'category',
              'closedDateTime',
              'cloudAppStates',
              'comments',
              'confidence',
              'createdDateTime',
              'description',
              'detectionIds',
              'eventDateTime',
              'feedback',
              'fileStates',
              'historyStates',
              'hostStates',
              'incidentIds',
              'investigationSecurityStates',
              'lastEventDateTime',
              'lastModifiedDateTime',
              'malwareStates',
              'messageSecurityStates',
              'networkConnections',
              'processes',
              'recommendedActions',
              'registryKeyStates',
              'securityResources',
              'severity',
              'sourceMaterials',
              'status',
              'tags',
              'title',
              'triggers',
              'uriClickSecurityStates',
              'userStates',
              'vendorInformation',
              'vulnerabilityStates',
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
    .output(MicrosoftGraphAlertCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAlerts: t.procedure
    .input(MicrosoftGraphAlertSchema)
    .output(MicrosoftGraphAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsAlertId: t.procedure
    .input(
      z.object({
        'alert-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'activityGroupName',
              'alertDetections',
              'assignedTo',
              'azureSubscriptionId',
              'azureTenantId',
              'category',
              'closedDateTime',
              'cloudAppStates',
              'comments',
              'confidence',
              'createdDateTime',
              'description',
              'detectionIds',
              'eventDateTime',
              'feedback',
              'fileStates',
              'historyStates',
              'hostStates',
              'incidentIds',
              'investigationSecurityStates',
              'lastEventDateTime',
              'lastModifiedDateTime',
              'malwareStates',
              'messageSecurityStates',
              'networkConnections',
              'processes',
              'recommendedActions',
              'registryKeyStates',
              'securityResources',
              'severity',
              'sourceMaterials',
              'status',
              'tags',
              'title',
              'triggers',
              'uriClickSecurityStates',
              'userStates',
              'vendorInformation',
              'vulnerabilityStates',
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
    .output(MicrosoftGraphAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAlertsAlertId: t.procedure
    .input(z.object({ 'alert-id': z.string(), body: MicrosoftGraphAlertSchema }))
    .output(MicrosoftGraphAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2: t.procedure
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
              'actorDisplayName',
              'actorDisplayName desc',
              'alertWebUrl',
              'alertWebUrl desc',
              'assignedTo',
              'assignedTo desc',
              'category',
              'category desc',
              'classification',
              'classification desc',
              'comments',
              'comments desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'detectionSource',
              'detectionSource desc',
              'detectorId',
              'detectorId desc',
              'determination',
              'determination desc',
              'evidence',
              'evidence desc',
              'firstActivityDateTime',
              'firstActivityDateTime desc',
              'incidentId',
              'incidentId desc',
              'incidentWebUrl',
              'incidentWebUrl desc',
              'lastActivityDateTime',
              'lastActivityDateTime desc',
              'lastUpdateDateTime',
              'lastUpdateDateTime desc',
              'mitreTechniques',
              'mitreTechniques desc',
              'providerAlertId',
              'providerAlertId desc',
              'recommendedActions',
              'recommendedActions desc',
              'resolvedDateTime',
              'resolvedDateTime desc',
              'serviceSource',
              'serviceSource desc',
              'severity',
              'severity desc',
              'status',
              'status desc',
              'tenantId',
              'tenantId desc',
              'threatDisplayName',
              'threatDisplayName desc',
              'threatFamilyName',
              'threatFamilyName desc',
              'title',
              'title desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'actorDisplayName',
              'alertWebUrl',
              'assignedTo',
              'category',
              'classification',
              'comments',
              'createdDateTime',
              'description',
              'detectionSource',
              'detectorId',
              'determination',
              'evidence',
              'firstActivityDateTime',
              'incidentId',
              'incidentWebUrl',
              'lastActivityDateTime',
              'lastUpdateDateTime',
              'mitreTechniques',
              'providerAlertId',
              'recommendedActions',
              'resolvedDateTime',
              'serviceSource',
              'severity',
              'status',
              'tenantId',
              'threatDisplayName',
              'threatFamilyName',
              'title',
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
    .output(MicrosoftGraphSecurityAlertCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAlertsV2: t.procedure
    .input(MicrosoftGraphSecurityAlertSchema)
    .output(MicrosoftGraphSecurityAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2Count: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2AlertId: t.procedure
    .input(
      z.object({
        'alert-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'actorDisplayName',
              'alertWebUrl',
              'assignedTo',
              'category',
              'classification',
              'comments',
              'createdDateTime',
              'description',
              'detectionSource',
              'detectorId',
              'determination',
              'evidence',
              'firstActivityDateTime',
              'incidentId',
              'incidentWebUrl',
              'lastActivityDateTime',
              'lastUpdateDateTime',
              'mitreTechniques',
              'providerAlertId',
              'recommendedActions',
              'resolvedDateTime',
              'serviceSource',
              'severity',
              'status',
              'tenantId',
              'threatDisplayName',
              'threatFamilyName',
              'title',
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
    .output(MicrosoftGraphSecurityAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAlertsV2AlertId: t.procedure
    .input(z.object({ 'alert-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAlertsV2AlertId: t.procedure
    .input(z.object({ 'alert-id': z.string(), body: MicrosoftGraphSecurityAlertSchema }))
    .output(MicrosoftGraphSecurityAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulation: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.enum(['id', 'simulationAutomations', 'simulations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'simulationAutomations', 'simulations']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAttackSimulationRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSecurityAttackSimulation: t.procedure
    .input(MicrosoftGraphAttackSimulationRootSchema)
    .output(MicrosoftGraphAttackSimulationRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomations: t.procedure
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
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'lastRunDateTime',
              'lastRunDateTime desc',
              'nextRunDateTime',
              'nextRunDateTime desc',
              'status',
              'status desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'lastRunDateTime',
              'nextRunDateTime',
              'status',
              'runs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'runs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSimulationAutomationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulationAutomations: t.procedure
    .input(MicrosoftGraphSimulationAutomationSchema)
    .output(MicrosoftGraphSimulationAutomationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(
      z.object({
        'simulationAutomation-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'lastRunDateTime',
              'nextRunDateTime',
              'status',
              'runs',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'runs']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSimulationAutomationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(z.object({ 'simulationAutomation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(
      z.object({
        'simulationAutomation-id': z.string(),
        body: MicrosoftGraphSimulationAutomationSchema,
      }),
    )
    .output(MicrosoftGraphSimulationAutomationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns: t.procedure
    .input(
      z.object({
        'simulationAutomation-id': z.string(),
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
              'endDateTime',
              'endDateTime desc',
              'simulationId',
              'simulationId desc',
              'startDateTime',
              'startDateTime desc',
              'status',
              'status desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'endDateTime', 'simulationId', 'startDateTime', 'status']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSimulationAutomationRunCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns: t.procedure
    .input(
      z.object({
        'simulationAutomation-id': z.string(),
        body: MicrosoftGraphSimulationAutomationRunSchema,
      }),
    )
    .output(MicrosoftGraphSimulationAutomationRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsCount: t.procedure
    .input(
      z.object({
        'simulationAutomation-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        z.object({
          'simulationAutomation-id': z.string(),
          'simulationAutomationRun-id': z.string(),
          $select: z
            .array(z.enum(['id', 'endDateTime', 'simulationId', 'startDateTime', 'status']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSimulationAutomationRunSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        z.object({
          'simulationAutomation-id': z.string(),
          'simulationAutomationRun-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        z.object({
          'simulationAutomation-id': z.string(),
          'simulationAutomationRun-id': z.string(),
          body: MicrosoftGraphSimulationAutomationRunSchema,
        }),
      )
      .output(MicrosoftGraphSimulationAutomationRunSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityAttackSimulationSimulations: t.procedure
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
              'attackTechnique',
              'attackTechnique desc',
              'attackType',
              'attackType desc',
              'automationId',
              'automationId desc',
              'completionDateTime',
              'completionDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'isAutomated',
              'isAutomated desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'launchDateTime',
              'launchDateTime desc',
              'payloadDeliveryPlatform',
              'payloadDeliveryPlatform desc',
              'report',
              'report desc',
              'status',
              'status desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'attackTechnique',
              'attackType',
              'automationId',
              'completionDateTime',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'isAutomated',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'launchDateTime',
              'payloadDeliveryPlatform',
              'report',
              'status',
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
    .output(MicrosoftGraphSimulationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulations: t.procedure
    .input(MicrosoftGraphSimulationSchema)
    .output(MicrosoftGraphSimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(
      z.object({
        'simulation-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'attackTechnique',
              'attackType',
              'automationId',
              'completionDateTime',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'isAutomated',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'launchDateTime',
              'payloadDeliveryPlatform',
              'report',
              'status',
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
    .output(MicrosoftGraphSimulationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(z.object({ 'simulation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(z.object({ 'simulation-id': z.string(), body: MicrosoftGraphSimulationSchema }))
    .output(MicrosoftGraphSimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCases: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.enum(['id', 'ediscoveryCases']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'ediscoveryCases']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityCasesRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCases: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSecurityCases: t.procedure
    .input(MicrosoftGraphSecurityCasesRootSchema)
    .output(MicrosoftGraphSecurityCasesRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCases: t.procedure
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
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'status',
              'status desc',
              'closedBy',
              'closedBy desc',
              'closedDateTime',
              'closedDateTime desc',
              'externalId',
              'externalId desc',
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
              'lastModifiedBy',
              'lastModifiedDateTime',
              'status',
              'closedBy',
              'closedDateTime',
              'externalId',
              'custodians',
              'noncustodialDataSources',
              'operations',
              'reviewSets',
              'searches',
              'settings',
              'tags',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'custodians',
              'noncustodialDataSources',
              'operations',
              'reviewSets',
              'searches',
              'settings',
              'tags',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCases: t.procedure
    .input(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .output(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'status',
              'closedBy',
              'closedDateTime',
              'externalId',
              'custodians',
              'noncustodialDataSources',
              'operations',
              'reviewSets',
              'searches',
              'settings',
              'tags',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'custodians',
              'noncustodialDataSources',
              'operations',
              'reviewSets',
              'searches',
              'settings',
              'tags',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(z.object({ 'ediscoveryCase-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoveryCaseSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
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
              'displayName',
              'displayName desc',
              'holdStatus',
              'holdStatus desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'releasedDateTime',
              'releasedDateTime desc',
              'status',
              'status desc',
              'acknowledgedDateTime',
              'acknowledgedDateTime desc',
              'email',
              'email desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'holdStatus',
              'lastModifiedDateTime',
              'releasedDateTime',
              'status',
              'acknowledgedDateTime',
              'email',
              'lastIndexOperation',
              'siteSources',
              'unifiedGroupSources',
              'userSources',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'lastIndexOperation',
              'siteSources',
              'unifiedGroupSources',
              'userSources',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoveryCustodianSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansCount: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          ids: z.array(z.string().nullable()).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          ids: z.array(z.string().nullable()).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoveryCustodian-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'holdStatus',
              'lastModifiedDateTime',
              'releasedDateTime',
              'status',
              'acknowledgedDateTime',
              'email',
              'lastIndexOperation',
              'siteSources',
              'unifiedGroupSources',
              'userSources',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'lastIndexOperation',
              'siteSources',
              'unifiedGroupSources',
              'userSources',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoveryCustodian-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoveryCustodian-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoveryCustodianSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdLastIndexOperation:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'action',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'percentProgress',
                'resultInfo',
                'status',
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
      .output(MicrosoftGraphSecurityEdiscoveryIndexOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityActivate:
    t.procedure
      .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoveryCustodian-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoveryCustodian-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRelease:
    t.procedure
      .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoveryCustodian-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoveryCustodian-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityUpdateIndex:
    t.procedure
      .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoveryCustodian-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'holdStatus',
                'holdStatus desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus', 'site']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'site']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          body: MicrosoftGraphSecuritySiteSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesCount:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'siteSource-id': z.string(),
          $select: z
            .array(
              z.enum(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus', 'site']),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'site']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'siteSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'siteSource-id': z.string(),
          body: MicrosoftGraphSecuritySiteSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceIdSite:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'siteSource-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdBy',
                'createdDateTime',
                'description',
                'eTag',
                'lastModifiedBy',
                'lastModifiedDateTime',
                'name',
                'parentReference',
                'webUrl',
                'displayName',
                'error',
                'root',
                'sharepointIds',
                'siteCollection',
                'createdByUser',
                'lastModifiedByUser',
                'analytics',
                'columns',
                'contentTypes',
                'drive',
                'drives',
                'externalColumns',
                'items',
                'lists',
                'operations',
                'permissions',
                'sites',
                'termStore',
                'termStores',
                'onenote',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'createdByUser',
                'lastModifiedByUser',
                'analytics',
                'columns',
                'contentTypes',
                'drive',
                'drives',
                'externalColumns',
                'items',
                'lists',
                'operations',
                'permissions',
                'sites',
                'termStore',
                'termStores',
                'onenote',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSiteSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'holdStatus',
                'holdStatus desc',
                'includedSources',
                'includedSources desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdBy',
                'createdDateTime',
                'displayName',
                'holdStatus',
                'includedSources',
                'group',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'group']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          body: MicrosoftGraphSecurityUnifiedGroupSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesCount:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'unifiedGroupSource-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdBy',
                'createdDateTime',
                'displayName',
                'holdStatus',
                'includedSources',
                'group',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'group']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'unifiedGroupSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'unifiedGroupSource-id': z.string(),
          body: MicrosoftGraphSecurityUnifiedGroupSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceIdGroup:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'unifiedGroupSource-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'deletedDateTime',
                'assignedLabels',
                'assignedLicenses',
                'classification',
                'createdDateTime',
                'description',
                'displayName',
                'expirationDateTime',
                'groupTypes',
                'hasMembersWithLicenseErrors',
                'isAssignableToRole',
                'licenseProcessingState',
                'mail',
                'mailEnabled',
                'mailNickname',
                'membershipRule',
                'membershipRuleProcessingState',
                'onPremisesDomainName',
                'onPremisesLastSyncDateTime',
                'onPremisesNetBiosName',
                'onPremisesProvisioningErrors',
                'onPremisesSamAccountName',
                'onPremisesSecurityIdentifier',
                'onPremisesSyncEnabled',
                'preferredDataLocation',
                'preferredLanguage',
                'proxyAddresses',
                'renewedDateTime',
                'securityEnabled',
                'securityIdentifier',
                'theme',
                'visibility',
                'allowExternalSenders',
                'autoSubscribeNewMembers',
                'hideFromAddressLists',
                'hideFromOutlookClients',
                'isSubscribedByMail',
                'unseenCount',
                'isArchived',
                'appRoleAssignments',
                'createdOnBehalfOf',
                'memberOf',
                'members',
                'membersWithLicenseErrors',
                'owners',
                'permissionGrants',
                'settings',
                'transitiveMemberOf',
                'transitiveMembers',
                'acceptedSenders',
                'calendar',
                'calendarView',
                'conversations',
                'events',
                'rejectedSenders',
                'threads',
                'drive',
                'drives',
                'sites',
                'extensions',
                'groupLifecyclePolicies',
                'planner',
                'onenote',
                'photo',
                'photos',
                'team',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'appRoleAssignments',
                'createdOnBehalfOf',
                'memberOf',
                'members',
                'membersWithLicenseErrors',
                'owners',
                'permissionGrants',
                'settings',
                'transitiveMemberOf',
                'transitiveMembers',
                'acceptedSenders',
                'calendar',
                'calendarView',
                'conversations',
                'events',
                'rejectedSenders',
                'threads',
                'drive',
                'drives',
                'sites',
                'extensions',
                'groupLifecyclePolicies',
                'planner',
                'onenote',
                'photo',
                'photos',
                'team',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'holdStatus',
                'holdStatus desc',
                'email',
                'email desc',
                'includedSources',
                'includedSources desc',
                'siteWebUrl',
                'siteWebUrl desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdBy',
                'createdDateTime',
                'displayName',
                'holdStatus',
                'email',
                'includedSources',
                'siteWebUrl',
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
      .output(MicrosoftGraphSecurityUserSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          body: MicrosoftGraphSecurityUserSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityUserSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesCount:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'userSource-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdBy',
                'createdDateTime',
                'displayName',
                'holdStatus',
                'email',
                'includedSources',
                'siteWebUrl',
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
      .output(MicrosoftGraphSecurityUserSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'userSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryCustodian-id': z.string(),
          'userSource-id': z.string(),
          body: MicrosoftGraphSecurityUserSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityUserSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityClose: t.procedure
    .input(z.object({ 'ediscoveryCase-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityReopen: t.procedure
    .input(z.object({ 'ediscoveryCase-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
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
              'displayName',
              'displayName desc',
              'holdStatus',
              'holdStatus desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'releasedDateTime',
              'releasedDateTime desc',
              'status',
              'status desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdDateTime',
              'displayName',
              'holdStatus',
              'lastModifiedDateTime',
              'releasedDateTime',
              'status',
              'dataSource',
              'lastIndexOperation',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'dataSource', 'lastIndexOperation']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesCount: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          ids: z.array(z.string().nullable()).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          ids: z.array(z.string().nullable()).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'displayName',
                'holdStatus',
                'lastModifiedDateTime',
                'releasedDateTime',
                'status',
                'dataSource',
                'lastIndexOperation',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'dataSource', 'lastIndexOperation']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
          body: MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
          body: MicrosoftGraphSecurityDataSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdLastIndexOperation:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'action',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'percentProgress',
                'resultInfo',
                'status',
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
      .output(MicrosoftGraphSecurityEdiscoveryIndexOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRelease:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityUpdateIndex:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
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
              'action',
              'action desc',
              'completedDateTime',
              'completedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'percentProgress',
              'percentProgress desc',
              'resultInfo',
              'resultInfo desc',
              'status',
              'status desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'action',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'percentProgress',
              'resultInfo',
              'status',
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
    .output(MicrosoftGraphSecurityCaseOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        body: MicrosoftGraphSecurityCaseOperationSchema,
      }),
    )
    .output(MicrosoftGraphSecurityCaseOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCount: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'caseOperation-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'action',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'percentProgress',
              'resultInfo',
              'status',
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
    .output(MicrosoftGraphSecurityCaseOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(z.object({ 'ediscoveryCase-id': z.string(), 'caseOperation-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'caseOperation-id': z.string(),
        body: MicrosoftGraphSecurityCaseOperationSchema,
      }),
    )
    .output(MicrosoftGraphSecurityCaseOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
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
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'createdBy', 'createdDateTime', 'displayName', 'queries']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'queries']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoveryReviewSetSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsCount: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoveryReviewSet-id': z.string(),
        $select: z
          .array(z.enum(['id', 'createdBy', 'createdDateTime', 'displayName', 'queries']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'queries']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoveryReviewSet-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoveryReviewSet-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoveryReviewSetSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdMicrosoftGraphSecurityAddToReviewSet:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryReviewSet-id': z.string(),
          additionalDataOptions: z
            .union([MicrosoftGraphSecurityAdditionalDataOptionsSchema, z.object({}).nullable()])
            .exactOptional(),
          search: z
            .union([MicrosoftGraphSecurityEdiscoverySearchSchema, z.object({}).nullable()])
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoveryReviewSet-id': z.string(),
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
              'contentQuery',
              'contentQuery desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'contentQuery',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedBy',
              'lastModifiedDateTime',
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
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetQueryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryReviewSet-id': z.string(),
          body: MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema,
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesCount:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryReviewSet-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryReviewSet-id': z.string(),
          'ediscoveryReviewSetQuery-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'contentQuery',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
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
      .output(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryReviewSet-id': z.string(),
          'ediscoveryReviewSetQuery-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryReviewSet-id': z.string(),
          'ediscoveryReviewSetQuery-id': z.string(),
          body: MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema,
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryIdMicrosoftGraphSecurityApplyTags:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryReviewSet-id': z.string(),
          'ediscoveryReviewSetQuery-id': z.string(),
          tagsToAdd: z
            .array(
              z.union([MicrosoftGraphSecurityEdiscoveryReviewTagSchema, z.object({}).nullable()]),
            )
            .exactOptional(),
          tagsToRemove: z
            .array(
              z.union([MicrosoftGraphSecurityEdiscoveryReviewTagSchema, z.object({}).nullable()]),
            )
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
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
              'contentQuery',
              'contentQuery desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'dataSourceScopes',
              'dataSourceScopes desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'contentQuery',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'dataSourceScopes',
              'additionalSources',
              'addToReviewSetOperation',
              'custodianSources',
              'lastEstimateStatisticsOperation',
              'noncustodialSources',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'additionalSources',
              'addToReviewSetOperation',
              'custodianSources',
              'lastEstimateStatisticsOperation',
              'noncustodialSources',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoverySearchSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesCount: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoverySearch-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'contentQuery',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'dataSourceScopes',
              'additionalSources',
              'addToReviewSetOperation',
              'custodianSources',
              'lastEstimateStatisticsOperation',
              'noncustodialSources',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'additionalSources',
              'addToReviewSetOperation',
              'custodianSources',
              'lastEstimateStatisticsOperation',
              'noncustodialSources',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoverySearch-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoverySearch-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoverySearchSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAddToReviewSetOperation:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'action',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'percentProgress',
                'resultInfo',
                'status',
                'reviewSet',
                'search',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'reviewSet', 'search']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryAddToReviewSetOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'holdStatus',
                'holdStatus desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          body: MicrosoftGraphSecurityDataSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesCount:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          'dataSource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          'dataSource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          'dataSource-id': z.string(),
          body: MicrosoftGraphSecurityDataSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
                'holdStatus',
                'holdStatus desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesCount:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesDataSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          'dataSource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdLastEstimateStatisticsOperation:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'action',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'percentProgress',
                'resultInfo',
                'status',
                'indexedItemCount',
                'indexedItemsSize',
                'mailboxCount',
                'siteCount',
                'unindexedItemCount',
                'unindexedItemsSize',
                'search',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'search']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryEstimateOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityEstimateStatistics:
    t.procedure
      .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoverySearch-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityPurgeData:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          purgeAreas: z
            .union([MicrosoftGraphSecurityPurgeAreasSchema, z.object({}).nullable()])
            .exactOptional(),
          purgeType: z
            .union([MicrosoftGraphSecurityPurgeTypeSchema, z.object({}).nullable()])
            .exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSources:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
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
                'displayName',
                'displayName desc',
                'holdStatus',
                'holdStatus desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
                'releasedDateTime',
                'releasedDateTime desc',
                'status',
                'status desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'displayName',
                'holdStatus',
                'lastModifiedDateTime',
                'releasedDateTime',
                'status',
                'dataSource',
                'lastIndexOperation',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'dataSource', 'lastIndexOperation']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesCount:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoverySearch-id': z.string(),
          'ediscoveryNoncustodialDataSource-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdDateTime',
                'displayName',
                'holdStatus',
                'lastModifiedDateTime',
                'releasedDateTime',
                'status',
                'dataSource',
                'lastIndexOperation',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'dataSource', 'lastIndexOperation']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        $select: z
          .array(z.enum(['id', 'ocr', 'redundancyDetection', 'topicModeling']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(z.object({ 'ediscoveryCase-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettingsMicrosoftGraphSecurityResetToDefault:
    t.procedure.input(z.object({ 'ediscoveryCase-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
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
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'childSelectability',
              'childSelectability desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'childSelectability',
              'childTags',
              'parent',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'childTags', 'parent']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsCount: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsMicrosoftGraphSecurityAsHierarchy: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'childSelectability',
              'childTags',
              'parent',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'childSelectability',
              'childSelectability desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseCollectionPaginationCountResponseSchema,
        z.object({
          value: z
            .array(
              z.union([MicrosoftGraphSecurityEdiscoveryReviewTagSchema, z.object({}).nullable()]),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoveryReviewTag-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'childSelectability',
              'childTags',
              'parent',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'childTags', 'parent']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(z.object({ 'ediscoveryCase-id': z.string(), 'ediscoveryReviewTag-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoveryReviewTag-id': z.string(),
        body: MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTags: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoveryReviewTag-id': z.string(),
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
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'childSelectability',
              'childSelectability desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'childSelectability',
              'childTags',
              'parent',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'childTags', 'parent']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsCount:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryReviewTag-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsEdiscoveryReviewTagId1:
    t.procedure
      .input(
        z.object({
          'ediscoveryCase-id': z.string(),
          'ediscoveryReviewTag-id': z.string(),
          'ediscoveryReviewTag-id1': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'childTags', 'parent']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdParent: t.procedure
    .input(
      z.object({
        'ediscoveryCase-id': z.string(),
        'ediscoveryReviewTag-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'childSelectability',
              'childTags',
              'parent',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'childTags', 'parent']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidents: t.procedure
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
              'assignedTo',
              'assignedTo desc',
              'classification',
              'classification desc',
              'comments',
              'comments desc',
              'createdDateTime',
              'createdDateTime desc',
              'customTags',
              'customTags desc',
              'determination',
              'determination desc',
              'displayName',
              'displayName desc',
              'incidentWebUrl',
              'incidentWebUrl desc',
              'lastUpdateDateTime',
              'lastUpdateDateTime desc',
              'redirectIncidentId',
              'redirectIncidentId desc',
              'severity',
              'severity desc',
              'status',
              'status desc',
              'tenantId',
              'tenantId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'assignedTo',
              'classification',
              'comments',
              'createdDateTime',
              'customTags',
              'determination',
              'displayName',
              'incidentWebUrl',
              'lastUpdateDateTime',
              'redirectIncidentId',
              'severity',
              'status',
              'tenantId',
              'alerts',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'alerts']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityIncidentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityIncidents: t.procedure
    .input(MicrosoftGraphSecurityIncidentSchema)
    .output(MicrosoftGraphSecurityIncidentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentId: t.procedure
    .input(
      z.object({
        'incident-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'assignedTo',
              'classification',
              'comments',
              'createdDateTime',
              'customTags',
              'determination',
              'displayName',
              'incidentWebUrl',
              'lastUpdateDateTime',
              'redirectIncidentId',
              'severity',
              'status',
              'tenantId',
              'alerts',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'alerts']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSecurityIncidentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityIncidentsIncidentId: t.procedure
    .input(z.object({ 'incident-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityIncidentsIncidentId: t.procedure
    .input(z.object({ 'incident-id': z.string(), body: MicrosoftGraphSecurityIncidentSchema }))
    .output(MicrosoftGraphSecurityIncidentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlerts: t.procedure
    .input(
      z.object({
        'incident-id': z.string(),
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
              'actorDisplayName',
              'actorDisplayName desc',
              'alertWebUrl',
              'alertWebUrl desc',
              'assignedTo',
              'assignedTo desc',
              'category',
              'category desc',
              'classification',
              'classification desc',
              'comments',
              'comments desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'detectionSource',
              'detectionSource desc',
              'detectorId',
              'detectorId desc',
              'determination',
              'determination desc',
              'evidence',
              'evidence desc',
              'firstActivityDateTime',
              'firstActivityDateTime desc',
              'incidentId',
              'incidentId desc',
              'incidentWebUrl',
              'incidentWebUrl desc',
              'lastActivityDateTime',
              'lastActivityDateTime desc',
              'lastUpdateDateTime',
              'lastUpdateDateTime desc',
              'mitreTechniques',
              'mitreTechniques desc',
              'providerAlertId',
              'providerAlertId desc',
              'recommendedActions',
              'recommendedActions desc',
              'resolvedDateTime',
              'resolvedDateTime desc',
              'serviceSource',
              'serviceSource desc',
              'severity',
              'severity desc',
              'status',
              'status desc',
              'tenantId',
              'tenantId desc',
              'threatDisplayName',
              'threatDisplayName desc',
              'threatFamilyName',
              'threatFamilyName desc',
              'title',
              'title desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'actorDisplayName',
              'alertWebUrl',
              'assignedTo',
              'category',
              'classification',
              'comments',
              'createdDateTime',
              'description',
              'detectionSource',
              'detectorId',
              'determination',
              'evidence',
              'firstActivityDateTime',
              'incidentId',
              'incidentWebUrl',
              'lastActivityDateTime',
              'lastUpdateDateTime',
              'mitreTechniques',
              'providerAlertId',
              'recommendedActions',
              'resolvedDateTime',
              'serviceSource',
              'severity',
              'status',
              'tenantId',
              'threatDisplayName',
              'threatFamilyName',
              'title',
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
    .output(MicrosoftGraphSecurityAlertCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlertsCount: t.procedure
    .input(
      z.object({
        'incident-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlertsAlertId: t.procedure
    .input(
      z.object({
        'incident-id': z.string(),
        'alert-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'actorDisplayName',
              'alertWebUrl',
              'assignedTo',
              'category',
              'classification',
              'comments',
              'createdDateTime',
              'description',
              'detectionSource',
              'detectorId',
              'determination',
              'evidence',
              'firstActivityDateTime',
              'incidentId',
              'incidentWebUrl',
              'lastActivityDateTime',
              'lastUpdateDateTime',
              'mitreTechniques',
              'providerAlertId',
              'recommendedActions',
              'resolvedDateTime',
              'serviceSource',
              'severity',
              'status',
              'tenantId',
              'threatDisplayName',
              'threatFamilyName',
              'title',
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
    .output(MicrosoftGraphSecurityAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityMicrosoftGraphSecurityRunHuntingQuery: t.procedure
    .input(z.object({ query: z.string().nullable().exactOptional() }))
    .output(z.union([MicrosoftGraphSecurityHuntingQueryResultsSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfiles: t.procedure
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
              'actionType',
              'actionType desc',
              'actionUrl',
              'actionUrl desc',
              'azureTenantId',
              'azureTenantId desc',
              'complianceInformation',
              'complianceInformation desc',
              'controlCategory',
              'controlCategory desc',
              'controlStateUpdates',
              'controlStateUpdates desc',
              'deprecated',
              'deprecated desc',
              'implementationCost',
              'implementationCost desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'maxScore',
              'maxScore desc',
              'rank',
              'rank desc',
              'remediation',
              'remediation desc',
              'remediationImpact',
              'remediationImpact desc',
              'service',
              'service desc',
              'threats',
              'threats desc',
              'tier',
              'tier desc',
              'title',
              'title desc',
              'userImpact',
              'userImpact desc',
              'vendorInformation',
              'vendorInformation desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'actionType',
              'actionUrl',
              'azureTenantId',
              'complianceInformation',
              'controlCategory',
              'controlStateUpdates',
              'deprecated',
              'implementationCost',
              'lastModifiedDateTime',
              'maxScore',
              'rank',
              'remediation',
              'remediationImpact',
              'service',
              'threats',
              'tier',
              'title',
              'userImpact',
              'vendorInformation',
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
    .output(MicrosoftGraphSecureScoreControlProfileCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecuritySecureScoreControlProfiles: t.procedure
    .input(MicrosoftGraphSecureScoreControlProfileSchema)
    .output(MicrosoftGraphSecureScoreControlProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfilesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(
      z.object({
        'secureScoreControlProfile-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'actionType',
              'actionUrl',
              'azureTenantId',
              'complianceInformation',
              'controlCategory',
              'controlStateUpdates',
              'deprecated',
              'implementationCost',
              'lastModifiedDateTime',
              'maxScore',
              'rank',
              'remediation',
              'remediationImpact',
              'service',
              'threats',
              'tier',
              'title',
              'userImpact',
              'vendorInformation',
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
    .output(MicrosoftGraphSecureScoreControlProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(z.object({ 'secureScoreControlProfile-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(
      z.object({
        'secureScoreControlProfile-id': z.string(),
        body: MicrosoftGraphSecureScoreControlProfileSchema,
      }),
    )
    .output(MicrosoftGraphSecureScoreControlProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScores: t.procedure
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
              'activeUserCount',
              'activeUserCount desc',
              'averageComparativeScores',
              'averageComparativeScores desc',
              'azureTenantId',
              'azureTenantId desc',
              'controlScores',
              'controlScores desc',
              'createdDateTime',
              'createdDateTime desc',
              'currentScore',
              'currentScore desc',
              'enabledServices',
              'enabledServices desc',
              'licensedUserCount',
              'licensedUserCount desc',
              'maxScore',
              'maxScore desc',
              'vendorInformation',
              'vendorInformation desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'activeUserCount',
              'averageComparativeScores',
              'azureTenantId',
              'controlScores',
              'createdDateTime',
              'currentScore',
              'enabledServices',
              'licensedUserCount',
              'maxScore',
              'vendorInformation',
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
    .output(MicrosoftGraphSecureScoreCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecuritySecureScores: t.procedure
    .input(MicrosoftGraphSecureScoreSchema)
    .output(MicrosoftGraphSecureScoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoresCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoresSecureScoreId: t.procedure
    .input(
      z.object({
        'secureScore-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'activeUserCount',
              'averageComparativeScores',
              'azureTenantId',
              'controlScores',
              'createdDateTime',
              'currentScore',
              'enabledServices',
              'licensedUserCount',
              'maxScore',
              'vendorInformation',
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
    .output(MicrosoftGraphSecureScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecuritySecureScoresSecureScoreId: t.procedure
    .input(z.object({ 'secureScore-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecuritySecureScoresSecureScoreId: t.procedure
    .input(z.object({ 'secureScore-id': z.string(), body: MicrosoftGraphSecureScoreSchema }))
    .output(MicrosoftGraphSecureScoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
