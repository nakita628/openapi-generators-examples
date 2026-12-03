import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphAlertSchema,
  MicrosoftGraphAttackSimulationRootSchema,
  MicrosoftGraphSecureScoreControlProfileSchema,
  MicrosoftGraphSecureScoreSchema,
  MicrosoftGraphSecurityAdditionalDataOptionsSchema,
  MicrosoftGraphSecurityAlertSchema,
  MicrosoftGraphSecurityCasesRootSchema,
  MicrosoftGraphSecurityEdiscoveryCaseSchema,
  MicrosoftGraphSecurityEdiscoveryReviewTagSchema,
  MicrosoftGraphSecurityEdiscoverySearchSchema,
  MicrosoftGraphSecurityIncidentSchema,
  MicrosoftGraphSecurityPurgeAreasSchema,
  MicrosoftGraphSecurityPurgeTypeSchema,
  MicrosoftGraphSecuritySchema,
  MicrosoftGraphSimulationAutomationSchema,
  MicrosoftGraphSimulationSchema,
} from '../components'

export const getSecurity = os
  .route({ method: 'GET', path: '/security', tags: ['security.security'], summary: 'Get security' })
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurity = os
  .route({
    method: 'PATCH',
    path: '/security',
    tags: ['security.security'],
    summary: 'Update security',
  })
  .input(MicrosoftGraphSecuritySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAlerts = os
  .route({
    method: 'GET',
    path: '/security/alerts',
    tags: ['security.alert'],
    summary: 'List alerts',
    description: 'Retrieve a list of alert objects.',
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

export const postSecurityAlerts = os
  .route({
    method: 'POST',
    path: '/security/alerts',
    tags: ['security.alert'],
    summary: 'Create new navigation property to alerts for security',
    successStatus: 201,
  })
  .input(MicrosoftGraphAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAlertsCount = os
  .route({
    method: 'GET',
    path: '/security/alerts/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAlertsAlertId = os
  .route({
    method: 'GET',
    path: '/security/alerts/{alert-id}',
    tags: ['security.alert'],
    summary: 'Get alerts from security',
  })
  .input(
    v.object({
      'alert-id': v.string(),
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

export const patchSecurityAlertsAlertId = os
  .route({
    method: 'PATCH',
    path: '/security/alerts/{alert-id}',
    tags: ['security.alert'],
    summary: 'Update the navigation property alerts in security',
  })
  .input(v.object({ 'alert-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAlertsV2 = os
  .route({
    method: 'GET',
    path: '/security/alerts_v2',
    tags: ['security.alert'],
    summary: 'List alerts_v2',
    description:
      'Get a list of alert resources that have been created to track suspicious activities in an organization. This operation lets you filter and sort through alerts to create an informed cyber security response. It exposes a collection of alerts that were flagged in your network, within the time range you specified in your environment retention policy. The most recent alerts are displayed at the top of the list.',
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

export const postSecurityAlertsV2 = os
  .route({
    method: 'POST',
    path: '/security/alerts_v2',
    tags: ['security.alert'],
    summary: 'Create new navigation property to alerts_v2 for security',
    successStatus: 201,
  })
  .input(MicrosoftGraphSecurityAlertSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAlertsV2Count = os
  .route({
    method: 'GET',
    path: '/security/alerts_v2/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAlertsV2AlertId = os
  .route({
    method: 'GET',
    path: '/security/alerts_v2/{alert-id}',
    tags: ['security.alert'],
    summary: 'Get alerts_v2 from security',
    description: 'A collection of alerts in Microsoft 365 Defender.',
  })
  .input(
    v.object({
      'alert-id': v.string(),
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

export const deleteSecurityAlertsV2AlertId = os
  .route({
    method: 'DELETE',
    path: '/security/alerts_v2/{alert-id}',
    tags: ['security.alert'],
    summary: 'Delete navigation property alerts_v2 for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'alert-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityAlertsV2AlertId = os
  .route({
    method: 'PATCH',
    path: '/security/alerts_v2/{alert-id}',
    tags: ['security.alert'],
    summary: 'Update the navigation property alerts_v2 in security',
  })
  .input(v.object({ 'alert-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulation = os
  .route({
    method: 'GET',
    path: '/security/attackSimulation',
    tags: ['security.attackSimulationRoot'],
    summary: 'Get attackSimulation from security',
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
          v.array(v.picklist(['id', 'simulationAutomations', 'simulations'])),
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
          v.array(v.picklist(['*', 'simulationAutomations', 'simulations'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityAttackSimulation = os
  .route({
    method: 'DELETE',
    path: '/security/attackSimulation',
    tags: ['security.attackSimulationRoot'],
    summary: 'Delete navigation property attackSimulation for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityAttackSimulation = os
  .route({
    method: 'PATCH',
    path: '/security/attackSimulation',
    tags: ['security.attackSimulationRoot'],
    summary: 'Update the navigation property attackSimulation in security',
  })
  .input(MicrosoftGraphAttackSimulationRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulationSimulationAutomations = os
  .route({
    method: 'GET',
    path: '/security/attackSimulation/simulationAutomations',
    tags: ['security.attackSimulationRoot'],
    summary: 'List simulationAutomations',
    description: 'Get a list of attack simulation automations for a tenant.',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'runs'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityAttackSimulationSimulationAutomations = os
  .route({
    method: 'POST',
    path: '/security/attackSimulation/simulationAutomations',
    tags: ['security.attackSimulationRoot'],
    summary: 'Create new navigation property to simulationAutomations for security',
    successStatus: 201,
  })
  .input(MicrosoftGraphSimulationAutomationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulationSimulationAutomationsCount = os
  .route({
    method: 'GET',
    path: '/security/attackSimulation/simulationAutomations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulationSimulationAutomationsSimulationAutomationId = os
  .route({
    method: 'GET',
    path: '/security/attackSimulation/simulationAutomations/{simulationAutomation-id}',
    tags: ['security.attackSimulationRoot'],
    summary: 'Get simulationAutomations from security',
    description: 'Represents simulation automation created to run on a tenant.',
  })
  .input(
    v.object({
      'simulationAutomation-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'runs'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationId = os
  .route({
    method: 'DELETE',
    path: '/security/attackSimulation/simulationAutomations/{simulationAutomation-id}',
    tags: ['security.attackSimulationRoot'],
    summary: 'Delete navigation property simulationAutomations for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'simulationAutomation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationId = os
  .route({
    method: 'PATCH',
    path: '/security/attackSimulation/simulationAutomations/{simulationAutomation-id}',
    tags: ['security.attackSimulationRoot'],
    summary: 'Update the navigation property simulationAutomations in security',
  })
  .input(v.object({ 'simulationAutomation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns = os
  .route({
    method: 'GET',
    path: '/security/attackSimulation/simulationAutomations/{simulationAutomation-id}/runs',
    tags: ['security.attackSimulationRoot'],
    summary: 'List runs',
    description: 'Get a list of the attack simulation automation runs for a tenant.',
  })
  .input(
    v.object({
      'simulationAutomation-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'endDateTime', 'simulationId', 'startDateTime', 'status'])),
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

export const postSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns = os
  .route({
    method: 'POST',
    path: '/security/attackSimulation/simulationAutomations/{simulationAutomation-id}/runs',
    tags: ['security.attackSimulationRoot'],
    summary: 'Create new navigation property to runs for security',
    successStatus: 201,
  })
  .input(v.object({ 'simulationAutomation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsCount = os
  .route({
    method: 'GET',
    path: '/security/attackSimulation/simulationAutomations/{simulationAutomation-id}/runs/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'simulationAutomation-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId =
  os
    .route({
      method: 'GET',
      path: '/security/attackSimulation/simulationAutomations/{simulationAutomation-id}/runs/{simulationAutomationRun-id}',
      tags: ['security.attackSimulationRoot'],
      summary: 'Get runs from security',
      description: 'A collection of simulation automation runs.',
    })
    .input(
      v.object({
        'simulationAutomation-id': v.string(),
        'simulationAutomationRun-id': v.string(),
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
            v.array(v.picklist(['id', 'endDateTime', 'simulationId', 'startDateTime', 'status'])),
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

export const deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId =
  os
    .route({
      method: 'DELETE',
      path: '/security/attackSimulation/simulationAutomations/{simulationAutomation-id}/runs/{simulationAutomationRun-id}',
      tags: ['security.attackSimulationRoot'],
      summary: 'Delete navigation property runs for security',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ 'simulationAutomation-id': v.string(), 'simulationAutomationRun-id': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId =
  os
    .route({
      method: 'PATCH',
      path: '/security/attackSimulation/simulationAutomations/{simulationAutomation-id}/runs/{simulationAutomationRun-id}',
      tags: ['security.attackSimulationRoot'],
      summary: 'Update the navigation property runs in security',
    })
    .input(
      v.object({ 'simulationAutomation-id': v.string(), 'simulationAutomationRun-id': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulationSimulations = os
  .route({
    method: 'GET',
    path: '/security/attackSimulation/simulations',
    tags: ['security.attackSimulationRoot'],
    summary: 'List simulations',
    description: 'Get a list of attack simulation campaigns for a tenant.',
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

export const postSecurityAttackSimulationSimulations = os
  .route({
    method: 'POST',
    path: '/security/attackSimulation/simulations',
    tags: ['security.attackSimulationRoot'],
    summary: 'Create new navigation property to simulations for security',
    successStatus: 201,
  })
  .input(MicrosoftGraphSimulationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulationSimulationsCount = os
  .route({
    method: 'GET',
    path: '/security/attackSimulation/simulations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityAttackSimulationSimulationsSimulationId = os
  .route({
    method: 'GET',
    path: '/security/attackSimulation/simulations/{simulation-id}',
    tags: ['security.attackSimulationRoot'],
    summary: 'Get simulations from security',
    description: 'Represents an attack simulation training campaign in a tenant.',
  })
  .input(
    v.object({
      'simulation-id': v.string(),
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

export const deleteSecurityAttackSimulationSimulationsSimulationId = os
  .route({
    method: 'DELETE',
    path: '/security/attackSimulation/simulations/{simulation-id}',
    tags: ['security.attackSimulationRoot'],
    summary: 'Delete navigation property simulations for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'simulation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityAttackSimulationSimulationsSimulationId = os
  .route({
    method: 'PATCH',
    path: '/security/attackSimulation/simulations/{simulation-id}',
    tags: ['security.attackSimulationRoot'],
    summary: 'Update the navigation property simulations in security',
  })
  .input(v.object({ 'simulation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCases = os
  .route({
    method: 'GET',
    path: '/security/cases',
    tags: ['security.casesRoot'],
    summary: 'Get cases from security',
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
          v.array(v.picklist(['id', 'ediscoveryCases'])),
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
          v.array(v.picklist(['*', 'ediscoveryCases'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityCases = os
  .route({
    method: 'DELETE',
    path: '/security/cases',
    tags: ['security.casesRoot'],
    summary: 'Delete navigation property cases for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCases = os
  .route({
    method: 'PATCH',
    path: '/security/cases',
    tags: ['security.casesRoot'],
    summary: 'Update the navigation property cases in security',
  })
  .input(MicrosoftGraphSecurityCasesRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCases = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases',
    tags: ['security.casesRoot'],
    summary: 'List ediscoveryCases',
    description: 'Get a list of the ediscoveryCase objects and their properties.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCases = os
  .route({
    method: 'POST',
    path: '/security/cases/ediscoveryCases',
    tags: ['security.casesRoot'],
    summary: 'Create ediscoveryCase',
    description: 'Create a new ediscoveryCase object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphSecurityEdiscoveryCaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesCount = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseId = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}',
    tags: ['security.casesRoot'],
    summary: 'Get ediscoveryCases from security',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseId = os
  .route({
    method: 'DELETE',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}',
    tags: ['security.casesRoot'],
    summary: 'Delete navigation property ediscoveryCases for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseId = os
  .route({
    method: 'PATCH',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}',
    tags: ['security.casesRoot'],
    summary: 'Update the navigation property ediscoveryCases in security',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians',
    tags: ['security.casesRoot'],
    summary: 'List ediscoveryCustodian',
    description: 'Get a list of the custodian objects and their properties.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians = os
  .route({
    method: 'POST',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians',
    tags: ['security.casesRoot'],
    summary: 'Create custodians',
    description:
      "Create a new ediscoveryCustodian object.\nAfter the custodian object is created, you will need to create the custodian's userSource to reference their mailbox and OneDrive for Business site.",
    successStatus: 201,
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansCount = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityApplyHold =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/microsoft.graph.security.applyHold',
      tags: ['security.Actions'],
      summary: 'Invoke action applyHold',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        ids: v.optional(v.array(v.nullable(v.string()))),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityRemoveHold =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/microsoft.graph.security.removeHold',
      tags: ['security.Actions'],
      summary: 'Invoke action removeHold',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        ids: v.optional(v.array(v.nullable(v.string()))),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}',
    tags: ['security.casesRoot'],
    summary: 'Get custodians from security',
    description: 'Returns a list of case ediscoveryCustodian objects for this case.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      'ediscoveryCustodian-id': v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId = os
  .route({
    method: 'DELETE',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}',
    tags: ['security.casesRoot'],
    summary: 'Delete navigation property custodians for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId = os
  .route({
    method: 'PATCH',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}',
    tags: ['security.casesRoot'],
    summary: 'Update the navigation property custodians in security',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdLastIndexOperation =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/lastIndexOperation',
      tags: ['security.casesRoot'],
      summary: 'List lastIndexOperation',
      description:
        'Get a list of the ediscoveryIndexOperations associated with an ediscoveryCustodian.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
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

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityActivate =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.activate',
      tags: ['security.Actions'],
      summary: 'Invoke action activate',
      description:
        'Activate a custodian that has been released from a case to make them part of the case again. For details, see Manage custodians in an eDiscovery (Premium) case.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityApplyHold =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.applyHold',
      tags: ['security.Actions'],
      summary: 'Invoke action applyHold',
      description:
        'Start the process of applying hold on eDiscovery custodians. After the operation is created, you can get the status by retrieving the `Location` parameter from the response headers. The location provides a URL that will return an eDiscoveryHoldOperation object.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRelease =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.release',
      tags: ['security.Actions'],
      summary: 'Invoke action release',
      description:
        'Release a custodian from a case. For details, see Release a custodian from a case.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRemoveHold =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.removeHold',
      tags: ['security.Actions'],
      summary: 'Invoke action removeHold',
      description:
        'Start the process of removing hold from eDiscovery custodians. After the operation is created, you can get the status by retrieving the `Location` parameter from the response headers. The location provides a URL that will return an eDiscoveryHoldOperation object.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityUpdateIndex =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.updateIndex',
      tags: ['security.Actions'],
      summary: 'Invoke action updateIndex',
      description:
        'Trigger an indexOperation to make a custodian and associated sources searchable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/siteSources',
      tags: ['security.casesRoot'],
      summary: 'List siteSources',
      description: 'Get a list of the siteSource objects associated with an ediscoveryCustodian.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'site'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/siteSources',
      tags: ['security.casesRoot'],
      summary: 'Create siteSource',
      description: 'Create a new siteSource object associated with an eDiscovery custodian.',
      successStatus: 201,
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesCount =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/siteSources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/siteSources/{siteSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Get siteSources from security',
      description: 'Data source entity for SharePoint sites associated with the custodian.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'siteSource-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'site'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId =
  os
    .route({
      method: 'DELETE',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/siteSources/{siteSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Delete navigation property siteSources for security',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'siteSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId =
  os
    .route({
      method: 'PATCH',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/siteSources/{siteSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Update the navigation property siteSources in security',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'siteSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceIdSite =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/siteSources/{siteSource-id}/site',
      tags: ['security.casesRoot'],
      summary: 'Get site from security',
      description: 'The SharePoint site associated with the siteSource.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'siteSource-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/unifiedGroupSources',
      tags: ['security.casesRoot'],
      summary: 'List unifiedGroupSources',
      description:
        'Get a list of the unifiedGroupSource objects associated with an ediscoveryCustodian.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'group'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/unifiedGroupSources',
      tags: ['security.casesRoot'],
      summary: 'Create custodian unifiedGroupSource',
      description:
        'Create a new unifiedGroupSource object associated with an eDiscovery custodian.',
      successStatus: 201,
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesCount =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/unifiedGroupSources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/unifiedGroupSources/{unifiedGroupSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Get unifiedGroupSources from security',
      description: 'Data source entity for groups associated with the custodian.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'unifiedGroupSource-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'group'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId =
  os
    .route({
      method: 'DELETE',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/unifiedGroupSources/{unifiedGroupSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Delete navigation property unifiedGroupSources for security',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'unifiedGroupSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId =
  os
    .route({
      method: 'PATCH',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/unifiedGroupSources/{unifiedGroupSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Update the navigation property unifiedGroupSources in security',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'unifiedGroupSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceIdGroup =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/unifiedGroupSources/{unifiedGroupSource-id}/group',
      tags: ['security.casesRoot'],
      summary: 'Get group from security',
      description: 'Represents a group.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'unifiedGroupSource-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/userSources',
      tags: ['security.casesRoot'],
      summary: 'List userSources',
      description: 'Get a list of the userSource objects associated with an ediscoveryCustodian.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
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

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/userSources',
      tags: ['security.casesRoot'],
      summary: 'Create custodian userSource',
      description: 'Create a new userSource object associated with an eDiscovery custodian.',
      successStatus: 201,
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryCustodian-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesCount =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/userSources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/userSources/{userSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Get userSources from security',
      description:
        "Data source entity for a the custodian. This is the container for a custodian's mailbox and OneDrive for Business site.",
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'userSource-id': v.string(),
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

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId =
  os
    .route({
      method: 'DELETE',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/userSources/{userSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Delete navigation property userSources for security',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'userSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId =
  os
    .route({
      method: 'PATCH',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/userSources/{userSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Update the navigation property userSources in security',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryCustodian-id': v.string(),
        'userSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityClose = os
  .route({
    method: 'POST',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/microsoft.graph.security.close',
    tags: ['security.Actions'],
    summary: 'Invoke action close',
    description: 'Close an eDiscovery case. For details, see Close a case.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityReopen = os
  .route({
    method: 'POST',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/microsoft.graph.security.reopen',
    tags: ['security.Actions'],
    summary: 'Invoke action reopen',
    description:
      'Reopen an eDiscovery case that was closed. For details, see Reopen a closed case.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources',
    tags: ['security.casesRoot'],
    summary: 'Get noncustodialDataSources from security',
    description: 'Returns a list of case ediscoveryNoncustodialDataSource objects for this case.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'dataSource', 'lastIndexOperation'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources = os
  .route({
    method: 'POST',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources',
    tags: ['security.casesRoot'],
    summary: 'Create nonCustodialDataSources',
    description: 'Create a new ediscoveryNoncustodialDataSource object.',
    successStatus: 201,
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesCount = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityApplyHold =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/microsoft.graph.security.applyHold',
      tags: ['security.Actions'],
      summary: 'Invoke action applyHold',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        ids: v.optional(v.array(v.nullable(v.string()))),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityRemoveHold =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/microsoft.graph.security.removeHold',
      tags: ['security.Actions'],
      summary: 'Invoke action removeHold',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        ids: v.optional(v.array(v.nullable(v.string()))),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Get noncustodialDataSources from security',
      description: 'Returns a list of case ediscoveryNoncustodialDataSource objects for this case.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'dataSource', 'lastIndexOperation'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId =
  os
    .route({
      method: 'DELETE',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Delete navigation property noncustodialDataSources for security',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId =
  os
    .route({
      method: 'PATCH',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Update the navigation property noncustodialDataSources in security',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/dataSource',
      tags: ['security.casesRoot'],
      summary: 'Get dataSource from security',
      description: 'User source or SharePoint site data source as non-custodial data source.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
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
              v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource =
  os
    .route({
      method: 'DELETE',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/dataSource',
      tags: ['security.casesRoot'],
      summary: 'Delete navigation property dataSource for security',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource =
  os
    .route({
      method: 'PATCH',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/dataSource',
      tags: ['security.casesRoot'],
      summary: 'Update the navigation property dataSource in security',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdLastIndexOperation =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/lastIndexOperation',
      tags: ['security.casesRoot'],
      summary: 'Get lastIndexOperation from security',
      description:
        'Operation entity that represents the latest indexing for the non-custodial data source.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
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

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityApplyHold =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/microsoft.graph.security.applyHold',
      tags: ['security.Actions'],
      summary: 'Invoke action applyHold',
      description:
        'Start the process of applying hold on eDiscovery non-custodial data sources. After the operation is created, you can get the status by retrieving the `Location` parameter from the response headers. The location provides a URL that will return an eDiscoveryHoldOperation object.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRelease =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/microsoft.graph.security.release',
      tags: ['security.Actions'],
      summary: 'Invoke action release',
      description: 'Release the non-custodial data source from the case.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRemoveHold =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/microsoft.graph.security.removeHold',
      tags: ['security.Actions'],
      summary: 'Invoke action removeHold',
      description:
        'Start the process of removing hold from eDiscovery non-custodial data sources. After the operation is created, you can get the status by retrieving the `Location` parameter from the response headers. The location provides a URL that will return an eDiscoveryHoldOperation object.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityUpdateIndex =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/microsoft.graph.security.updateIndex',
      tags: ['security.Actions'],
      summary: 'Invoke action updateIndex',
      description:
        'Trigger an indexOperation to make a non-custodial data source and its associated data source searchable.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/operations',
    tags: ['security.casesRoot'],
    summary: 'List caseOperations',
    description: 'Get a list of the caseOperation objects and their properties.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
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

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations = os
  .route({
    method: 'POST',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/operations',
    tags: ['security.casesRoot'],
    summary: 'Create new navigation property to operations for security',
    successStatus: 201,
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCount = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/operations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/operations/{caseOperation-id}',
    tags: ['security.casesRoot'],
    summary: 'Get operations from security',
    description: 'Returns a list of case caseOperation objects for this case.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      'caseOperation-id': v.string(),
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

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId = os
  .route({
    method: 'DELETE',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/operations/{caseOperation-id}',
    tags: ['security.casesRoot'],
    summary: 'Delete navigation property operations for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'caseOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId = os
  .route({
    method: 'PATCH',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/operations/{caseOperation-id}',
    tags: ['security.casesRoot'],
    summary: 'Update the navigation property operations in security',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'caseOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets',
    tags: ['security.casesRoot'],
    summary: 'List reviewSets',
    description: 'Get a list of ediscoveryReviewSet objects associated with an eDiscovery case.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'queries'])),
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
          v.array(v.picklist(['*', 'queries'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets = os
  .route({
    method: 'POST',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets',
    tags: ['security.casesRoot'],
    summary: 'Create reviewSets',
    description: 'Create a new ediscoveryReviewSet object.',
    successStatus: 201,
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsCount = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}',
    tags: ['security.casesRoot'],
    summary: 'Get reviewSets from security',
    description: 'Returns a list of eDiscoveryReviewSet objects in the case.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      'ediscoveryReviewSet-id': v.string(),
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
          v.array(v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'queries'])),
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
          v.array(v.picklist(['*', 'queries'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId = os
  .route({
    method: 'DELETE',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}',
    tags: ['security.casesRoot'],
    summary: 'Delete navigation property reviewSets for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryReviewSet-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId = os
  .route({
    method: 'PATCH',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}',
    tags: ['security.casesRoot'],
    summary: 'Update the navigation property reviewSets in security',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryReviewSet-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdMicrosoftGraphSecurityAddToReviewSet =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/microsoft.graph.security.addToReviewSet',
      tags: ['security.Actions'],
      summary: 'Invoke action addToReviewSet',
      description:
        'Start the process of adding a collection from Microsoft 365 services to a review set. After the operation is created, you can get the status of the operation by retrieving the `Location` parameter from the response headers. The location provides a URL that will return a Add to review set operation.',
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/queries',
      tags: ['security.casesRoot'],
      summary: 'List queries',
      description: 'Get the list of queries associated with an eDiscovery review set.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewSet-id': v.string(),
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

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/queries',
      tags: ['security.casesRoot'],
      summary: 'Create ediscoveryReviewSetQuery',
      description: 'Create a new ediscoveryReviewSetQuery object.',
      successStatus: 201,
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryReviewSet-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesCount =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/queries/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewSet-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/queries/{ediscoveryReviewSetQuery-id}',
      tags: ['security.casesRoot'],
      summary: 'Get queries from security',
      description: 'Represents queries within the review set.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewSet-id': v.string(),
        'ediscoveryReviewSetQuery-id': v.string(),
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

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId =
  os
    .route({
      method: 'DELETE',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/queries/{ediscoveryReviewSetQuery-id}',
      tags: ['security.casesRoot'],
      summary: 'Delete navigation property queries for security',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewSet-id': v.string(),
        'ediscoveryReviewSetQuery-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId =
  os
    .route({
      method: 'PATCH',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/queries/{ediscoveryReviewSetQuery-id}',
      tags: ['security.casesRoot'],
      summary: 'Update the navigation property queries in security',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewSet-id': v.string(),
        'ediscoveryReviewSetQuery-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryIdMicrosoftGraphSecurityApplyTags =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/queries/{ediscoveryReviewSetQuery-id}/microsoft.graph.security.applyTags',
      tags: ['security.Actions'],
      summary: 'Invoke action applyTags',
      description:
        'Apply tags to files in an eDiscovery review set. For details, see Tag documents in a review set in eDiscovery.',
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches',
    tags: ['security.casesRoot'],
    summary: 'List searches',
    description: 'Get the list of ediscoverySearch resources from an eDiscoveryCase object.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches = os
  .route({
    method: 'POST',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches',
    tags: ['security.casesRoot'],
    summary: 'Create searches',
    description: 'Create a new ediscoverySearch object.',
    successStatus: 201,
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesCount = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}',
    tags: ['security.casesRoot'],
    summary: 'Get searches from security',
    description: 'Returns a list of eDiscoverySearch objects associated with this case.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      'ediscoverySearch-id': v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId = os
  .route({
    method: 'DELETE',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}',
    tags: ['security.casesRoot'],
    summary: 'Delete navigation property searches for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoverySearch-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId = os
  .route({
    method: 'PATCH',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}',
    tags: ['security.casesRoot'],
    summary: 'Update the navigation property searches in security',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoverySearch-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAddToReviewSetOperation =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/addToReviewSetOperation',
      tags: ['security.casesRoot'],
      summary: 'Get addToReviewSetOperation from security',
      description: 'Adds the results of the eDiscovery search to the specified reviewSet.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'reviewSet', 'search'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/additionalSources',
      tags: ['security.casesRoot'],
      summary: 'List additionalSources',
      description: 'Get the list of additional sources associated with an eDiscovery search.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/additionalSources',
      tags: ['security.casesRoot'],
      summary: 'Add additional sources',
      description: 'Create a new additional source associated with an eDiscovery search.',
      successStatus: 201,
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoverySearch-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesCount =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/additionalSources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/additionalSources/{dataSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Get additionalSources from security',
      description: 'Adds an additional source to the eDiscovery search.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
        'dataSource-id': v.string(),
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
              v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId =
  os
    .route({
      method: 'DELETE',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/additionalSources/{dataSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Delete navigation property additionalSources for security',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
        'dataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId =
  os
    .route({
      method: 'PATCH',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/additionalSources/{dataSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Update the navigation property additionalSources in security',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
        'dataSource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSources =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/custodianSources',
      tags: ['security.casesRoot'],
      summary: 'List custodianSources',
      description: 'Get the list of custodial data sources associated with an eDiscovery search.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesCount =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/custodianSources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesDataSourceId =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/custodianSources/{dataSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Get custodianSources from security',
      description: 'Custodian sources that are included in the eDiscovery search.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
        'dataSource-id': v.string(),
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
              v.picklist(['id', 'createdBy', 'createdDateTime', 'displayName', 'holdStatus']),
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

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdLastEstimateStatisticsOperation =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/lastEstimateStatisticsOperation',
      tags: ['security.casesRoot'],
      summary: 'List lastEstimateStatisticsOperation',
      description: 'Get the last  ediscoveryEstimateOperation objects and their properties.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'search'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityEstimateStatistics =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/microsoft.graph.security.estimateStatistics',
      tags: ['security.Actions'],
      summary: 'Invoke action estimateStatistics',
      description:
        'Run an estimate of the number of emails and documents in the eDiscovery search. To learn more about searches in eDiscovery, see Collect data for a case in eDiscovery (Premium).',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoverySearch-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityPurgeData =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/microsoft.graph.security.purgeData',
      tags: ['security.Actions'],
      summary: 'Invoke action purgeData',
      successStatus: 204,
      successDescription: 'Success',
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSources =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/noncustodialSources',
      tags: ['security.casesRoot'],
      summary: 'Get noncustodialSources from security',
      description: 'noncustodialDataSource sources that are included in the eDiscovery search',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'dataSource', 'lastIndexOperation'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesCount =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/noncustodialSources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesEdiscoveryNoncustodialDataSourceId =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/noncustodialSources/{ediscoveryNoncustodialDataSource-id}',
      tags: ['security.casesRoot'],
      summary: 'Get noncustodialSources from security',
      description: 'noncustodialDataSource sources that are included in the eDiscovery search',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoverySearch-id': v.string(),
        'ediscoveryNoncustodialDataSource-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'dataSource', 'lastIndexOperation'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/settings',
    tags: ['security.casesRoot'],
    summary: 'Get ediscoveryCaseSettings',
    description: 'Read the properties and relationships of an ediscoveryCaseSettings object.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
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
          v.array(v.picklist(['id', 'ocr', 'redundancyDetection', 'topicModeling'])),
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

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings = os
  .route({
    method: 'DELETE',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/settings',
    tags: ['security.casesRoot'],
    summary: 'Delete navigation property settings for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings = os
  .route({
    method: 'PATCH',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/settings',
    tags: ['security.casesRoot'],
    summary: 'Update ediscoveryCaseSettings',
    description: 'Update the properties of an ediscoveryCaseSettings object.',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettingsMicrosoftGraphSecurityResetToDefault =
  os
    .route({
      method: 'POST',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/settings/microsoft.graph.security.resetToDefault',
      tags: ['security.Actions'],
      summary: 'Invoke action resetToDefault',
      description: 'Reset a caseSettings object to the default values.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'ediscoveryCase-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags',
    tags: ['security.casesRoot'],
    summary: 'List tags',
    description: 'Get a list of eDiscoveryReviewTag objects and their properties.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'childTags', 'parent'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags = os
  .route({
    method: 'POST',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags',
    tags: ['security.casesRoot'],
    summary: 'Create tags',
    description: 'Create a new ediscoveryReviewTag object.',
    successStatus: 201,
  })
  .input(v.object({ 'ediscoveryCase-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsCount = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsMicrosoftGraphSecurityAsHierarchy =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags/microsoft.graph.security.asHierarchy()',
      tags: ['security.Functions'],
      summary: 'Invoke function asHierarchy',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags/{ediscoveryReviewTag-id}',
    tags: ['security.casesRoot'],
    summary: 'Get tags from security',
    description: 'Returns a list of ediscoveryReviewTag objects associated to this case.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      'ediscoveryReviewTag-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'childTags', 'parent'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId = os
  .route({
    method: 'DELETE',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags/{ediscoveryReviewTag-id}',
    tags: ['security.casesRoot'],
    summary: 'Delete navigation property tags for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryReviewTag-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId = os
  .route({
    method: 'PATCH',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags/{ediscoveryReviewTag-id}',
    tags: ['security.casesRoot'],
    summary: 'Update the navigation property tags in security',
  })
  .input(v.object({ 'ediscoveryCase-id': v.string(), 'ediscoveryReviewTag-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTags = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags/{ediscoveryReviewTag-id}/childTags',
    tags: ['security.casesRoot'],
    summary: 'Get childTags from security',
    description: 'Returns the tags that are a child of a tag.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      'ediscoveryReviewTag-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'childTags', 'parent'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsCount =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags/{ediscoveryReviewTag-id}/childTags/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewTag-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsEdiscoveryReviewTagId1 =
  os
    .route({
      method: 'GET',
      path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags/{ediscoveryReviewTag-id}/childTags/{ediscoveryReviewTag-id1}',
      tags: ['security.casesRoot'],
      summary: 'Get childTags from security',
      description: 'Returns the tags that are a child of a tag.',
    })
    .input(
      v.object({
        'ediscoveryCase-id': v.string(),
        'ediscoveryReviewTag-id': v.string(),
        'ediscoveryReviewTag-id1': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'childTags', 'parent'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdParent = os
  .route({
    method: 'GET',
    path: '/security/cases/ediscoveryCases/{ediscoveryCase-id}/tags/{ediscoveryReviewTag-id}/parent',
    tags: ['security.casesRoot'],
    summary: 'Get parent from security',
    description: 'Returns the parent tag of the specified tag.',
  })
  .input(
    v.object({
      'ediscoveryCase-id': v.string(),
      'ediscoveryReviewTag-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'childTags', 'parent'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityIncidents = os
  .route({
    method: 'GET',
    path: '/security/incidents',
    tags: ['security.incident'],
    summary: 'List incidents',
    description:
      'Get a list of incident objects that Microsoft 365 Defender has created to track attacks in an organization. Attacks are typically inflicted on different types of entities, such as devices, users, and mailboxes, resulting in multiple alert objects. Microsoft 365 Defender correlates alerts with the same attack techniques or the same attacker into an **incident**.  This operation allows you to filter and sort through incidents to create an informed cyber security response. It exposes a collection of incidents that were flagged in your network, within the time range you specified in your environment retention policy. The most recent incidents are displayed at the top of the list.',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'alerts'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecurityIncidents = os
  .route({
    method: 'POST',
    path: '/security/incidents',
    tags: ['security.incident'],
    summary: 'Create new navigation property to incidents for security',
    successStatus: 201,
  })
  .input(MicrosoftGraphSecurityIncidentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityIncidentsCount = os
  .route({
    method: 'GET',
    path: '/security/incidents/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityIncidentsIncidentId = os
  .route({
    method: 'GET',
    path: '/security/incidents/{incident-id}',
    tags: ['security.incident'],
    summary: 'Get incidents from security',
    description:
      'A collection of incidents in Microsoft 365 Defender, each of which is a set of correlated alerts and associated metadata that reflects the story of an attack.',
  })
  .input(
    v.object({
      'incident-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'alerts'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecurityIncidentsIncidentId = os
  .route({
    method: 'DELETE',
    path: '/security/incidents/{incident-id}',
    tags: ['security.incident'],
    summary: 'Delete navigation property incidents for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'incident-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecurityIncidentsIncidentId = os
  .route({
    method: 'PATCH',
    path: '/security/incidents/{incident-id}',
    tags: ['security.incident'],
    summary: 'Update the navigation property incidents in security',
  })
  .input(v.object({ 'incident-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityIncidentsIncidentIdAlerts = os
  .route({
    method: 'GET',
    path: '/security/incidents/{incident-id}/alerts',
    tags: ['security.incident'],
    summary: 'Get alerts from security',
    description: 'The list of related alerts. Supports $expand.',
  })
  .input(
    v.object({
      'incident-id': v.string(),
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

export const getSecurityIncidentsIncidentIdAlertsCount = os
  .route({
    method: 'GET',
    path: '/security/incidents/{incident-id}/alerts/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'incident-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecurityIncidentsIncidentIdAlertsAlertId = os
  .route({
    method: 'GET',
    path: '/security/incidents/{incident-id}/alerts/{alert-id}',
    tags: ['security.incident'],
    summary: 'Get alerts from security',
    description: 'The list of related alerts. Supports $expand.',
  })
  .input(
    v.object({
      'incident-id': v.string(),
      'alert-id': v.string(),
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

export const postSecurityMicrosoftGraphSecurityRunHuntingQuery = os
  .route({
    method: 'POST',
    path: '/security/microsoft.graph.security.runHuntingQuery',
    tags: ['security.Actions'],
    summary: 'Invoke action runHuntingQuery',
    successStatus: 201,
  })
  .input(v.partial(v.object({ query: v.nullable(v.string()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecuritySecureScoreControlProfiles = os
  .route({
    method: 'GET',
    path: '/security/secureScoreControlProfiles',
    tags: ['security.secureScoreControlProfile'],
    summary: 'List secureScoreControlProfiles',
    description:
      'Retrieve the properties and relationships of a secureScoreControlProfiles object.',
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

export const postSecuritySecureScoreControlProfiles = os
  .route({
    method: 'POST',
    path: '/security/secureScoreControlProfiles',
    tags: ['security.secureScoreControlProfile'],
    summary: 'Create new navigation property to secureScoreControlProfiles for security',
    successStatus: 201,
  })
  .input(MicrosoftGraphSecureScoreControlProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecuritySecureScoreControlProfilesCount = os
  .route({
    method: 'GET',
    path: '/security/secureScoreControlProfiles/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecuritySecureScoreControlProfilesSecureScoreControlProfileId = os
  .route({
    method: 'GET',
    path: '/security/secureScoreControlProfiles/{secureScoreControlProfile-id}',
    tags: ['security.secureScoreControlProfile'],
    summary: 'Get secureScoreControlProfiles from security',
  })
  .input(
    v.object({
      'secureScoreControlProfile-id': v.string(),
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

export const deleteSecuritySecureScoreControlProfilesSecureScoreControlProfileId = os
  .route({
    method: 'DELETE',
    path: '/security/secureScoreControlProfiles/{secureScoreControlProfile-id}',
    tags: ['security.secureScoreControlProfile'],
    summary: 'Delete navigation property secureScoreControlProfiles for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'secureScoreControlProfile-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecuritySecureScoreControlProfilesSecureScoreControlProfileId = os
  .route({
    method: 'PATCH',
    path: '/security/secureScoreControlProfiles/{secureScoreControlProfile-id}',
    tags: ['security.secureScoreControlProfile'],
    summary: 'Update the navigation property secureScoreControlProfiles in security',
  })
  .input(v.object({ 'secureScoreControlProfile-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecuritySecureScores = os
  .route({
    method: 'GET',
    path: '/security/secureScores',
    tags: ['security.secureScore'],
    summary: 'List secureScores',
    description: 'Retrieve a list of secureScore objects.',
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

export const postSecuritySecureScores = os
  .route({
    method: 'POST',
    path: '/security/secureScores',
    tags: ['security.secureScore'],
    summary: 'Create new navigation property to secureScores for security',
    successStatus: 201,
  })
  .input(MicrosoftGraphSecureScoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecuritySecureScoresCount = os
  .route({
    method: 'GET',
    path: '/security/secureScores/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecuritySecureScoresSecureScoreId = os
  .route({
    method: 'GET',
    path: '/security/secureScores/{secureScore-id}',
    tags: ['security.secureScore'],
    summary: 'Get secureScores from security',
  })
  .input(
    v.object({
      'secureScore-id': v.string(),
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

export const deleteSecuritySecureScoresSecureScoreId = os
  .route({
    method: 'DELETE',
    path: '/security/secureScores/{secureScore-id}',
    tags: ['security.secureScore'],
    summary: 'Delete navigation property secureScores for security',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'secureScore-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSecuritySecureScoresSecureScoreId = os
  .route({
    method: 'PATCH',
    path: '/security/secureScores/{secureScore-id}',
    tags: ['security.secureScore'],
    summary: 'Update the navigation property secureScores in security',
  })
  .input(v.object({ 'secureScore-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
