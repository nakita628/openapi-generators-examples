import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'cases',
                'alerts_v2',
                'incidents',
                'attackSimulation',
                'alerts',
                'secureScoreControlProfiles',
                'secureScores',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'cases',
                'alerts_v2',
                'incidents',
                'attackSimulation',
                'alerts',
                'secureScoreControlProfiles',
                'secureScores',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsAlertId: t.procedure
    .input(
      v.object({
        'alert-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAlertsAlertId: t.procedure
    .input(v.object({ 'alert-id': v.string(), body: MicrosoftGraphAlertSchema }))
    .output(MicrosoftGraphAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2AlertId: t.procedure
    .input(
      v.object({
        'alert-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphSecurityAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAlertsV2AlertId: t.procedure
    .input(v.object({ 'alert-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAlertsV2AlertId: t.procedure
    .input(v.object({ 'alert-id': v.string(), body: MicrosoftGraphSecurityAlertSchema }))
    .output(MicrosoftGraphSecurityAlertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulation: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'simulationAutomations', 'simulations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'simulationAutomations', 'simulations'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'runs'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(
      v.object({
        'simulationAutomation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'runs'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSimulationAutomationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(v.object({ 'simulationAutomation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(
      v.object({
        'simulationAutomation-id': v.string(),
        body: MicrosoftGraphSimulationAutomationSchema,
      }),
    )
    .output(MicrosoftGraphSimulationAutomationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns: t.procedure
    .input(
      v.object({
        'simulationAutomation-id': v.string(),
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
                'endDateTime',
                'endDateTime desc',
                'simulationId',
                'simulationId desc',
                'startDateTime',
                'startDateTime desc',
                'status',
                'status desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'endDateTime', 'simulationId', 'startDateTime', 'status'])),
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
    .output(MicrosoftGraphSimulationAutomationRunCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns: t.procedure
    .input(
      v.object({
        'simulationAutomation-id': v.string(),
        body: MicrosoftGraphSimulationAutomationRunSchema,
      }),
    )
    .output(MicrosoftGraphSimulationAutomationRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsCount: t.procedure
    .input(
      v.object({
        'simulationAutomation-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        v.object({
          'simulationAutomation-id': v.string(),
          'simulationAutomationRun-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'endDateTime', 'simulationId', 'startDateTime', 'status'])),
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
      .output(MicrosoftGraphSimulationAutomationRunSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        v.object({
          'simulationAutomation-id': v.string(),
          'simulationAutomationRun-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        v.object({
          'simulationAutomation-id': v.string(),
          'simulationAutomationRun-id': v.string(),
          body: MicrosoftGraphSimulationAutomationRunSchema,
        }),
      )
      .output(MicrosoftGraphSimulationAutomationRunSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityAttackSimulationSimulations: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(
      v.object({
        'simulation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphSimulationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(v.object({ 'simulation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(v.object({ 'simulation-id': v.string(), body: MicrosoftGraphSimulationSchema }))
    .output(MicrosoftGraphSimulationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCases: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'ediscoveryCases'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'ediscoveryCases'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'custodians',
                'noncustodialDataSources',
                'operations',
                'reviewSets',
                'searches',
                'settings',
                'tags',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'custodians',
                'noncustodialDataSources',
                'operations',
                'reviewSets',
                'searches',
                'settings',
                'tags',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(v.object({ 'ediscoveryCase-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        body: MicrosoftGraphSecurityEdiscoveryCaseSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'lastIndexOperation',
                'siteSources',
                'unifiedGroupSources',
                'userSources',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        body: MicrosoftGraphSecurityEdiscoveryCustodianSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansCount: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          ids: v.optional(v.array(v.nullable(v.string()))),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          ids: v.optional(v.array(v.nullable(v.string()))),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'lastIndexOperation',
                'siteSources',
                'unifiedGroupSources',
                'userSources',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCustodianSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'action',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'percentProgress',
                  'resultInfo',
                  'status',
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
      .output(MicrosoftGraphSecurityEdiscoveryIndexOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityActivate:
    t.procedure
      .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRelease:
    t.procedure
      .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityUpdateIndex:
    t.procedure
      .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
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
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'holdStatus',
                  'holdStatus desc',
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
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'site',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'site'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'siteSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'site',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'site'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecuritySiteSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'siteSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'siteSource-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'siteSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSiteSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'includedSources',
                  'group',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'group'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'unifiedGroupSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'includedSources',
                  'group',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'group'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecurityUnifiedGroupSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'unifiedGroupSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'unifiedGroupSource-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'unifiedGroupSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphGroupSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'email',
                  'includedSources',
                  'siteWebUrl',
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
      .output(MicrosoftGraphSecurityUserSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'userSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'email',
                  'includedSources',
                  'siteWebUrl',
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
      .output(MicrosoftGraphSecurityUserSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'userSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryCustodian-id': v.string(),
          'userSource-id': v.string(),
          body: MicrosoftGraphSecurityUserSourceSchema,
        }),
      )
      .output(MicrosoftGraphSecurityUserSourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityClose: t.procedure
    .input(v.object({ 'ediscoveryCase-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityReopen: t.procedure
    .input(v.object({ 'ediscoveryCase-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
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
                'displayName',
                'holdStatus',
                'lastModifiedDateTime',
                'releasedDateTime',
                'status',
                'dataSource',
                'lastIndexOperation',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'dataSource', 'lastIndexOperation'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        body: MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesCount: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          ids: v.optional(v.array(v.nullable(v.string()))),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          ids: v.optional(v.array(v.nullable(v.string()))),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'dataSource', 'lastIndexOperation'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'action',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'percentProgress',
                  'resultInfo',
                  'status',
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
      .output(MicrosoftGraphSecurityEdiscoveryIndexOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRelease:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityUpdateIndex:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'action',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'percentProgress',
                'resultInfo',
                'status',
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
    .output(MicrosoftGraphSecurityCaseOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        body: MicrosoftGraphSecurityCaseOperationSchema,
      }),
    )
    .output(MicrosoftGraphSecurityCaseOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCount: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'caseOperation-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'action',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'percentProgress',
                'resultInfo',
                'status',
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
    .output(MicrosoftGraphSecurityCaseOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'caseOperation-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'caseOperation-id': v.string(),
        body: MicrosoftGraphSecurityCaseOperationSchema,
      }),
    )
    .output(MicrosoftGraphSecurityCaseOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'queries'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'queries'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        body: MicrosoftGraphSecurityEdiscoveryReviewSetSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsCount: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewSet-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'queries'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'queries'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryReviewSet-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewSet-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryReviewSet-id': v.string(),
          additionalDataOptions: v.optional(
            v.union([MicrosoftGraphSecurityAdditionalDataOptionsSchema, v.nullable(v.object({}))]),
          ),
          search: v.optional(
            v.union([MicrosoftGraphSecurityEdiscoverySearchSchema, v.nullable(v.object({}))]),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewSet-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'contentQuery',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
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
    .output(MicrosoftGraphSecurityEdiscoveryReviewSetQueryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryReviewSet-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryReviewSet-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryReviewSet-id': v.string(),
          'ediscoveryReviewSetQuery-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'contentQuery',
                  'createdBy',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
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
      .output(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryReviewSet-id': v.string(),
          'ediscoveryReviewSetQuery-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryReviewSet-id': v.string(),
          'ediscoveryReviewSetQuery-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryReviewSet-id': v.string(),
          'ediscoveryReviewSetQuery-id': v.string(),
          tagsToAdd: v.optional(
            v.array(
              v.union([MicrosoftGraphSecurityEdiscoveryReviewTagSchema, v.nullable(v.object({}))]),
            ),
          ),
          tagsToRemove: v.optional(
            v.array(
              v.union([MicrosoftGraphSecurityEdiscoveryReviewTagSchema, v.nullable(v.object({}))]),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'additionalSources',
                'addToReviewSetOperation',
                'custodianSources',
                'lastEstimateStatisticsOperation',
                'noncustodialSources',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        body: MicrosoftGraphSecurityEdiscoverySearchSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesCount: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'additionalSources',
                'addToReviewSetOperation',
                'custodianSources',
                'lastEstimateStatisticsOperation',
                'noncustodialSources',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoverySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoverySearch-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'reviewSet', 'search'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryAddToReviewSetOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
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
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'holdStatus',
                  'holdStatus desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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
      .output(MicrosoftGraphSecurityDataSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          'dataSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          'dataSource-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          'dataSource-id': v.string(),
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
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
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
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'holdStatus',
                  'holdStatus desc',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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
      .output(MicrosoftGraphSecurityDataSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesCount:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesDataSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          'dataSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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
      .output(MicrosoftGraphSecurityDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdLastEstimateStatisticsOperation:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'search'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryEstimateOperationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityEstimateStatistics:
    t.procedure
      .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoverySearch-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityPurgeData:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          purgeAreas: v.optional(
            v.union([MicrosoftGraphSecurityPurgeAreasSchema, v.nullable(v.object({}))]),
          ),
          purgeType: v.optional(
            v.union([MicrosoftGraphSecurityPurgeTypeSchema, v.nullable(v.object({}))]),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSources:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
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
                  'displayName',
                  'holdStatus',
                  'lastModifiedDateTime',
                  'releasedDateTime',
                  'status',
                  'dataSource',
                  'lastIndexOperation',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'dataSource', 'lastIndexOperation'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesCount:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoverySearch-id': v.string(),
          'ediscoveryNoncustodialDataSource-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'dataSource', 'lastIndexOperation'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'ocr', 'redundancyDetection', 'topicModeling'])),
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
    .output(MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(v.object({ 'ediscoveryCase-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        body: MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettingsMicrosoftGraphSecurityResetToDefault:
    t.procedure.input(v.object({ 'ediscoveryCase-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'childTags', 'parent'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        body: MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsCount: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsMicrosoftGraphSecurityAsHierarchy: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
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
              v.union([MicrosoftGraphSecurityEdiscoveryReviewTagSchema, v.nullable(v.object({}))]),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewTag-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'childTags', 'parent'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryReviewTag-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewTag-id': v.string(),
        body: MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTags: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewTag-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'childTags', 'parent'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsCount:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryReviewTag-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsEdiscoveryReviewTagId1:
    t.procedure
      .input(
        v.object({
          'ediscoveryCase-id': v.string(),
          'ediscoveryReviewTag-id': v.string(),
          'ediscoveryReviewTag-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  'id',
                  'createdBy',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'childSelectability',
                  'childTags',
                  'parent',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'childTags', 'parent'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdParent: t.procedure
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewTag-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'childTags', 'parent'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityEdiscoveryReviewTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidents: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'alerts'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentId: t.procedure
    .input(
      v.object({
        'incident-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'alerts'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphSecurityIncidentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityIncidentsIncidentId: t.procedure
    .input(v.object({ 'incident-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityIncidentsIncidentId: t.procedure
    .input(v.object({ 'incident-id': v.string(), body: MicrosoftGraphSecurityIncidentSchema }))
    .output(MicrosoftGraphSecurityIncidentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlerts: t.procedure
    .input(
      v.object({
        'incident-id': v.string(),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphSecurityAlertCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlertsCount: t.procedure
    .input(
      v.object({
        'incident-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlertsAlertId: t.procedure
    .input(
      v.object({
        'incident-id': v.string(),
        'alert-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphSecurityAlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityMicrosoftGraphSecurityRunHuntingQuery: t.procedure
    .input(v.partial(v.object({ query: v.nullable(v.string()) })))
    .output(v.union([MicrosoftGraphSecurityHuntingQueryResultsSchema, v.nullable(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfiles: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(
      v.object({
        'secureScoreControlProfile-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphSecureScoreControlProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(v.object({ 'secureScoreControlProfile-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(
      v.object({
        'secureScoreControlProfile-id': v.string(),
        body: MicrosoftGraphSecureScoreControlProfileSchema,
      }),
    )
    .output(MicrosoftGraphSecureScoreControlProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScores: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoresSecureScoreId: t.procedure
    .input(
      v.object({
        'secureScore-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphSecureScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecuritySecureScoresSecureScoreId: t.procedure
    .input(v.object({ 'secureScore-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecuritySecureScoresSecureScoreId: t.procedure
    .input(v.object({ 'secureScore-id': v.string(), body: MicrosoftGraphSecureScoreSchema }))
    .output(MicrosoftGraphSecureScoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
