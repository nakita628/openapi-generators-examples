import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'cases',
                'alerts_v2',
                'incidents',
                'attackSimulation',
                'alerts',
                'secureScoreControlProfiles',
                'secureScores',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'cases',
                'alerts_v2',
                'incidents',
                'attackSimulation',
                'alerts',
                'secureScoreControlProfiles',
                'secureScores',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecuritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurity: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSecuritySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecuritySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlerts: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAlertCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAlerts: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAlertSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsCount: t.procedure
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
  getSecurityAlertsAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'alert-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAlertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAlertsAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'alert-id': Schema.String, body: MicrosoftGraphAlertSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityAlertCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAlertsV2: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSecurityAlertSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityAlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAlertsV2Count: t.procedure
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
  getSecurityAlertsV2AlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'alert-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityAlertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAlertsV2AlertId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'alert-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAlertsV2AlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'alert-id': Schema.String, body: MicrosoftGraphSecurityAlertSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityAlertSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'simulationAutomations', 'simulations'])).check(
              Schema.isUnique(),
            ),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'simulationAutomations', 'simulations'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAttackSimulationRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSecurityAttackSimulation: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAttackSimulationRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAttackSimulationRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomations: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'runs'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationAutomationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulationAutomations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSimulationAutomationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationAutomationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsCount: t.procedure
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
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'simulationAutomation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'runs'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationAutomationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'simulationAutomation-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'simulationAutomation-id': Schema.String,
          body: MicrosoftGraphSimulationAutomationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationAutomationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'simulationAutomation-id': Schema.String,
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
                'endDateTime',
                'endDateTime desc',
                'simulationId',
                'simulationId desc',
                'startDateTime',
                'startDateTime desc',
                'status',
                'status desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'endDateTime', 'simulationId', 'startDateTime', 'status']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSimulationAutomationRunCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'simulationAutomation-id': Schema.String,
          body: MicrosoftGraphSimulationAutomationRunSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationAutomationRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'simulationAutomation-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'simulationAutomation-id': Schema.String,
            'simulationAutomationRun-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals(['id', 'endDateTime', 'simulationId', 'startDateTime', 'status']),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationAutomationRunSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'simulationAutomation-id': Schema.String,
            'simulationAutomationRun-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'simulationAutomation-id': Schema.String,
            'simulationAutomationRun-id': Schema.String,
            body: MicrosoftGraphSimulationAutomationRunSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationAutomationRunSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityAttackSimulationSimulations: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityAttackSimulationSimulations: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSimulationSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityAttackSimulationSimulationsCount: t.procedure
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
  getSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'simulation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'simulation-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityAttackSimulationSimulationsSimulationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'simulation-id': Schema.String, body: MicrosoftGraphSimulationSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSimulationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'ediscoveryCases'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'ediscoveryCases'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityCasesRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCases: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSecurityCases: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSecurityCasesRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityCasesRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCases: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'custodians',
                'noncustodialDataSources',
                'operations',
                'reviewSets',
                'searches',
                'settings',
                'tags',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCaseCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCases: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCaseSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesCount: t.procedure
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
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'custodians',
                'noncustodialDataSources',
                'operations',
                'reviewSets',
                'searches',
                'settings',
                'tags',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ediscoveryCase-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoveryCaseSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'lastIndexOperation',
                'siteSources',
                'unifiedGroupSources',
                'userSources',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCustodianCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoveryCustodianSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCustodianSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            ids: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            ids: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryCustodian-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'lastIndexOperation',
                'siteSources',
                'unifiedGroupSources',
                'userSources',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCustodianSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryCustodian-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryCustodian-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoveryCustodianSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCustodianSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdLastIndexOperation:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'action',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'percentProgress',
                  'resultInfo',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryIndexOperationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityActivate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRelease:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityUpdateIndex:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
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
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'holdStatus',
                  'holdStatus desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'site',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'site'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecuritySiteSourceCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            body: MicrosoftGraphSecuritySiteSourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecuritySiteSourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'siteSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'site',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'site'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecuritySiteSourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'siteSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'siteSource-id': Schema.String,
            body: MicrosoftGraphSecuritySiteSourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecuritySiteSourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceIdSite:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'siteSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSiteSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'includedSources',
                  'group',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'group'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphSecurityUnifiedGroupSourceCollectionResponseSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            body: MicrosoftGraphSecurityUnifiedGroupSourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityUnifiedGroupSourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'unifiedGroupSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'includedSources',
                  'group',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'group'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityUnifiedGroupSourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'unifiedGroupSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'unifiedGroupSource-id': Schema.String,
            body: MicrosoftGraphSecurityUnifiedGroupSourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityUnifiedGroupSourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceIdGroup:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'unifiedGroupSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphGroupSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'email',
                  'includedSources',
                  'siteWebUrl',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityUserSourceCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            body: MicrosoftGraphSecurityUserSourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityUserSourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'userSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                  'email',
                  'includedSources',
                  'siteWebUrl',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityUserSourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'userSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryCustodian-id': Schema.String,
            'userSource-id': Schema.String,
            body: MicrosoftGraphSecurityUserSourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityUserSourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityClose: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ediscoveryCase-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityReopen: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ediscoveryCase-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'dataSource', 'lastIndexOperation'])).check(
              Schema.isUnique(),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            ids: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            ids: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'dataSource', 'lastIndexOperation'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
            body: MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema,
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityDataSourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
            body: MicrosoftGraphSecurityDataSourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityDataSourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdLastIndexOperation:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'action',
                  'completedDateTime',
                  'createdBy',
                  'createdDateTime',
                  'percentProgress',
                  'resultInfo',
                  'status',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryIndexOperationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityApplyHold:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRelease:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRemoveHold:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityUpdateIndex:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'action',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'percentProgress',
                'resultInfo',
                'status',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityCaseOperationCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          body: MicrosoftGraphSecurityCaseOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityCaseOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'caseOperation-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'action',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'percentProgress',
                'resultInfo',
                'status',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityCaseOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ediscoveryCase-id': Schema.String, 'caseOperation-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'caseOperation-id': Schema.String,
          body: MicrosoftGraphSecurityCaseOperationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityCaseOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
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
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'displayName',
                'displayName desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'createdBy', 'createdDateTime', 'displayName', 'queries']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'queries'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewSetCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoveryReviewSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryReviewSet-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'createdBy', 'createdDateTime', 'displayName', 'queries']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'queries'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryReviewSet-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryReviewSet-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoveryReviewSetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdMicrosoftGraphSecurityAddToReviewSet:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryReviewSet-id': Schema.String,
            additionalDataOptions: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphSecurityAdditionalDataOptionsSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
            search: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphSecurityEdiscoverySearchSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryReviewSet-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'contentQuery',
                'createdBy',
                'createdDateTime',
                'description',
                'displayName',
                'lastModifiedBy',
                'lastModifiedDateTime',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphSecurityEdiscoveryReviewSetQueryCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryReviewSet-id': Schema.String,
            body: MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryReviewSet-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryReviewSet-id': Schema.String,
            'ediscoveryReviewSetQuery-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'contentQuery',
                  'createdBy',
                  'createdDateTime',
                  'description',
                  'displayName',
                  'lastModifiedBy',
                  'lastModifiedDateTime',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryReviewSet-id': Schema.String,
            'ediscoveryReviewSetQuery-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryReviewSet-id': Schema.String,
            'ediscoveryReviewSetQuery-id': Schema.String,
            body: MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewSetQuerySchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryIdMicrosoftGraphSecurityApplyTags:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryReviewSet-id': Schema.String,
            'ediscoveryReviewSetQuery-id': Schema.String,
            tagsToAdd: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
                  Schema.NullOr(Schema.Struct({})),
                ]),
              ),
            ),
            tagsToRemove: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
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
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'additionalSources',
                'addToReviewSetOperation',
                'custodianSources',
                'lastEstimateStatisticsOperation',
                'noncustodialSources',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoverySearchCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoverySearchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoverySearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoverySearch-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'additionalSources',
                'addToReviewSetOperation',
                'custodianSources',
                'lastEstimateStatisticsOperation',
                'noncustodialSources',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoverySearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ediscoveryCase-id': Schema.String, 'ediscoverySearch-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoverySearch-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoverySearchSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoverySearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAddToReviewSetOperation:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'reviewSet', 'search'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryAddToReviewSetOperationSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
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
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'holdStatus',
                  'holdStatus desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityDataSourceCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            body: MicrosoftGraphSecurityDataSourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityDataSourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            'dataSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityDataSourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            'dataSource-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            'dataSource-id': Schema.String,
            body: MicrosoftGraphSecurityDataSourceSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityDataSourceSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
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
                  'createdBy',
                  'createdBy desc',
                  'createdDateTime',
                  'createdDateTime desc',
                  'displayName',
                  'displayName desc',
                  'holdStatus',
                  'holdStatus desc',
                ]),
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityDataSourceCollectionResponseSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesDataSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            'dataSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'createdDateTime',
                  'displayName',
                  'holdStatus',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityDataSourceSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdLastEstimateStatisticsOperation:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'search'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryEstimateOperationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityEstimateStatistics:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityPurgeData:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            purgeAreas: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphSecurityPurgeAreasSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
            purgeType: Schema.optionalKey(
              Schema.Union([
                MicrosoftGraphSecurityPurgeTypeSchema,
                Schema.NullOr(Schema.Struct({})),
              ]),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSources:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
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
              ).check(Schema.isUnique()),
            ),
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'dataSource', 'lastIndexOperation'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceCollectionResponseSchema,
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesEdiscoveryNoncustodialDataSourceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoverySearch-id': Schema.String,
            'ediscoveryNoncustodialDataSource-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'dataSource', 'lastIndexOperation'])).check(
                Schema.isUnique(),
              ),
            ),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryNoncustodialDataSourceSchema),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'ocr', 'redundancyDetection', 'topicModeling']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ediscoveryCase-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryCaseSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettingsMicrosoftGraphSecurityResetToDefault:
    t.procedure
      .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ediscoveryCase-id': Schema.String })))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'childTags', 'parent'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsMicrosoftGraphSecurityAsHierarchy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ).check(Schema.isUnique()),
          ),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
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
                  MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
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
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryReviewTag-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'childTags', 'parent'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryReviewTag-id': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryReviewTag-id': Schema.String,
          body: MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewTagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryReviewTag-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'childTags', 'parent'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewTagCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsCount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryReviewTag-id': Schema.String,
            $search: Schema.optionalKey(Schema.String),
            $filter: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsEdiscoveryReviewTagId1:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'ediscoveryCase-id': Schema.String,
            'ediscoveryReviewTag-id': Schema.String,
            'ediscoveryReviewTag-id1': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  'id',
                  'createdBy',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'childSelectability',
                  'childTags',
                  'parent',
                ]),
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'childTags', 'parent'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewTagSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdParent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ediscoveryCase-id': Schema.String,
          'ediscoveryReviewTag-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'createdBy',
                'description',
                'displayName',
                'lastModifiedDateTime',
                'childSelectability',
                'childTags',
                'parent',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'childTags', 'parent'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityEdiscoveryReviewTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidents: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'alerts'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityIncidentCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityIncidents: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSecurityIncidentSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityIncidentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsCount: t.procedure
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
  getSecurityIncidentsIncidentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'incident-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'alerts'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityIncidentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecurityIncidentsIncidentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'incident-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecurityIncidentsIncidentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'incident-id': Schema.String, body: MicrosoftGraphSecurityIncidentSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityIncidentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'incident-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityAlertCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlertsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'incident-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityIncidentsIncidentIdAlertsAlertId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'incident-id': Schema.String,
          'alert-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecurityAlertSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityMicrosoftGraphSecurityRunHuntingQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          MicrosoftGraphSecurityHuntingQueryResultsSchema,
          Schema.NullOr(Schema.Struct({})),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfiles: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreControlProfileCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecuritySecureScoreControlProfiles: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreControlProfileSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreControlProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoreControlProfilesCount: t.procedure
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
  getSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'secureScoreControlProfile-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreControlProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'secureScoreControlProfile-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecuritySecureScoreControlProfilesSecureScoreControlProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'secureScoreControlProfile-id': Schema.String,
          body: MicrosoftGraphSecureScoreControlProfileSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreControlProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScores: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecuritySecureScores: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecuritySecureScoresCount: t.procedure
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
  getSecuritySecureScoresSecureScoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'secureScore-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecuritySecureScoresSecureScoreId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'secureScore-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSecuritySecureScoresSecureScoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'secureScore-id': Schema.String, body: MicrosoftGraphSecureScoreSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSecureScoreSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
