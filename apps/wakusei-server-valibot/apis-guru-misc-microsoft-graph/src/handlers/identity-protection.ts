import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphIdentityProtectionRootSchema,
  MicrosoftGraphRiskDetectionSchema,
  MicrosoftGraphRiskyServicePrincipalSchema,
  MicrosoftGraphRiskyUserSchema,
  MicrosoftGraphServicePrincipalRiskDetectionSchema,
} from '../components'

export const getIdentityProtection = os
  .route({
    method: 'GET',
    path: '/identityProtection',
    tags: ['identityProtection.identityProtectionRoot'],
    summary: 'Get identityProtection',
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
              'riskDetections',
              'riskyServicePrincipals',
              'riskyUsers',
              'servicePrincipalRiskDetections',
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
              'riskDetections',
              'riskyServicePrincipals',
              'riskyUsers',
              'servicePrincipalRiskDetections',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtection = os
  .route({
    method: 'PATCH',
    path: '/identityProtection',
    tags: ['identityProtection.identityProtectionRoot'],
    summary: 'Update identityProtection',
  })
  .input(MicrosoftGraphIdentityProtectionRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskDetections = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskDetections',
    tags: ['identityProtection.riskDetection'],
    summary: 'List riskDetections',
    description: 'Get a list of the riskDetection objects and their properties.',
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
              'additionalInfo',
              'additionalInfo desc',
              'correlationId',
              'correlationId desc',
              'detectedDateTime',
              'detectedDateTime desc',
              'detectionTimingType',
              'detectionTimingType desc',
              'ipAddress',
              'ipAddress desc',
              'lastUpdatedDateTime',
              'lastUpdatedDateTime desc',
              'location',
              'location desc',
              'requestId',
              'requestId desc',
              'riskDetail',
              'riskDetail desc',
              'riskEventType',
              'riskEventType desc',
              'riskLevel',
              'riskLevel desc',
              'riskState',
              'riskState desc',
              'source',
              'source desc',
              'tokenIssuerType',
              'tokenIssuerType desc',
              'userDisplayName',
              'userDisplayName desc',
              'userId',
              'userId desc',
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
              'activity',
              'activityDateTime',
              'additionalInfo',
              'correlationId',
              'detectedDateTime',
              'detectionTimingType',
              'ipAddress',
              'lastUpdatedDateTime',
              'location',
              'requestId',
              'riskDetail',
              'riskEventType',
              'riskLevel',
              'riskState',
              'source',
              'tokenIssuerType',
              'userDisplayName',
              'userId',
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

export const postIdentityProtectionRiskDetections = os
  .route({
    method: 'POST',
    path: '/identityProtection/riskDetections',
    tags: ['identityProtection.riskDetection'],
    summary: 'Create new navigation property to riskDetections for identityProtection',
    successStatus: 201,
  })
  .input(MicrosoftGraphRiskDetectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskDetectionsCount = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskDetections/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskDetectionsRiskDetectionId = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskDetections/{riskDetection-id}',
    tags: ['identityProtection.riskDetection'],
    summary: 'Get riskDetections from identityProtection',
    description:
      'Risk detection in Azure AD Identity Protection and the associated information about the detection.',
  })
  .input(
    v.object({
      'riskDetection-id': v.string(),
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
              'additionalInfo',
              'correlationId',
              'detectedDateTime',
              'detectionTimingType',
              'ipAddress',
              'lastUpdatedDateTime',
              'location',
              'requestId',
              'riskDetail',
              'riskEventType',
              'riskLevel',
              'riskState',
              'source',
              'tokenIssuerType',
              'userDisplayName',
              'userId',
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

export const deleteIdentityProtectionRiskDetectionsRiskDetectionId = os
  .route({
    method: 'DELETE',
    path: '/identityProtection/riskDetections/{riskDetection-id}',
    tags: ['identityProtection.riskDetection'],
    summary: 'Delete navigation property riskDetections for identityProtection',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'riskDetection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionRiskDetectionsRiskDetectionId = os
  .route({
    method: 'PATCH',
    path: '/identityProtection/riskDetections/{riskDetection-id}',
    tags: ['identityProtection.riskDetection'],
    summary: 'Update the navigation property riskDetections in identityProtection',
  })
  .input(v.object({ 'riskDetection-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyServicePrincipals = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyServicePrincipals',
    tags: ['identityProtection.riskyServicePrincipal'],
    summary: 'List riskyServicePrincipals',
    description: 'Retrieve the properties and relationships of riskyServicePrincipal objects.',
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
              'appId',
              'appId desc',
              'displayName',
              'displayName desc',
              'isEnabled',
              'isEnabled desc',
              'isProcessing',
              'isProcessing desc',
              'riskDetail',
              'riskDetail desc',
              'riskLastUpdatedDateTime',
              'riskLastUpdatedDateTime desc',
              'riskLevel',
              'riskLevel desc',
              'riskState',
              'riskState desc',
              'servicePrincipalType',
              'servicePrincipalType desc',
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
              'appId',
              'displayName',
              'isEnabled',
              'isProcessing',
              'riskDetail',
              'riskLastUpdatedDateTime',
              'riskLevel',
              'riskState',
              'servicePrincipalType',
              'history',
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
          v.array(v.picklist(['*', 'history'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProtectionRiskyServicePrincipals = os
  .route({
    method: 'POST',
    path: '/identityProtection/riskyServicePrincipals',
    tags: ['identityProtection.riskyServicePrincipal'],
    summary: 'Create new navigation property to riskyServicePrincipals for identityProtection',
    successStatus: 201,
  })
  .input(MicrosoftGraphRiskyServicePrincipalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyServicePrincipalsCount = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyServicePrincipals/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphConfirmCompromised = os
  .route({
    method: 'POST',
    path: '/identityProtection/riskyServicePrincipals/microsoft.graph.confirmCompromised',
    tags: ['identityProtection.Actions'],
    summary: 'Invoke action confirmCompromised',
    description:
      "Confirm one or more riskyServicePrincipal objects as compromised. This action sets the targeted service principal account's risk level to `high`.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.partial(v.object({ servicePrincipalIds: v.array(v.nullable(v.string())) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphDismiss = os
  .route({
    method: 'POST',
    path: '/identityProtection/riskyServicePrincipals/microsoft.graph.dismiss',
    tags: ['identityProtection.Actions'],
    summary: 'Invoke action dismiss',
    description:
      "Dismiss the risk of one or more riskyServicePrincipal objects. This action sets the targeted service principal account's risk level to `none`. You can dismiss up to 60 service principal accounts in one request.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.partial(v.object({ servicePrincipalIds: v.array(v.nullable(v.string())) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}',
    tags: ['identityProtection.riskyServicePrincipal'],
    summary: 'Get riskyServicePrincipals from identityProtection',
    description: 'Azure AD service principals that are at risk.',
  })
  .input(
    v.object({
      'riskyServicePrincipal-id': v.string(),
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
              'appId',
              'displayName',
              'isEnabled',
              'isProcessing',
              'riskDetail',
              'riskLastUpdatedDateTime',
              'riskLevel',
              'riskState',
              'servicePrincipalType',
              'history',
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
          v.array(v.picklist(['*', 'history'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId = os
  .route({
    method: 'DELETE',
    path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}',
    tags: ['identityProtection.riskyServicePrincipal'],
    summary: 'Delete navigation property riskyServicePrincipals for identityProtection',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'riskyServicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId = os
  .route({
    method: 'PATCH',
    path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}',
    tags: ['identityProtection.riskyServicePrincipal'],
    summary: 'Update the navigation property riskyServicePrincipals in identityProtection',
  })
  .input(v.object({ 'riskyServicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}/history',
    tags: ['identityProtection.riskyServicePrincipal'],
    summary: 'List history (risk history of riskyServicePrincipal)',
    description: 'Get the risk history of a riskyServicePrincipal object.',
  })
  .input(
    v.object({
      'riskyServicePrincipal-id': v.string(),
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
              'appId',
              'appId desc',
              'displayName',
              'displayName desc',
              'isEnabled',
              'isEnabled desc',
              'isProcessing',
              'isProcessing desc',
              'riskDetail',
              'riskDetail desc',
              'riskLastUpdatedDateTime',
              'riskLastUpdatedDateTime desc',
              'riskLevel',
              'riskLevel desc',
              'riskState',
              'riskState desc',
              'servicePrincipalType',
              'servicePrincipalType desc',
              'activity',
              'activity desc',
              'initiatedBy',
              'initiatedBy desc',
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
              'appId',
              'displayName',
              'isEnabled',
              'isProcessing',
              'riskDetail',
              'riskLastUpdatedDateTime',
              'riskLevel',
              'riskState',
              'servicePrincipalType',
              'activity',
              'initiatedBy',
              'history',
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
          v.array(v.picklist(['*', 'history'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory = os
  .route({
    method: 'POST',
    path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}/history',
    tags: ['identityProtection.riskyServicePrincipal'],
    summary: 'Create new navigation property to history for identityProtection',
    successStatus: 201,
  })
  .input(v.object({ 'riskyServicePrincipal-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryCount = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}/history/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'riskyServicePrincipal-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId =
  os
    .route({
      method: 'GET',
      path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}/history/{riskyServicePrincipalHistoryItem-id}',
      tags: ['identityProtection.riskyServicePrincipal'],
      summary: 'Get history from identityProtection',
      description: 'Represents the risk history of Azure AD service principals.',
    })
    .input(
      v.object({
        'riskyServicePrincipal-id': v.string(),
        'riskyServicePrincipalHistoryItem-id': v.string(),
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
                'appId',
                'displayName',
                'isEnabled',
                'isProcessing',
                'riskDetail',
                'riskLastUpdatedDateTime',
                'riskLevel',
                'riskState',
                'servicePrincipalType',
                'activity',
                'initiatedBy',
                'history',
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
            v.array(v.picklist(['*', 'history'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId =
  os
    .route({
      method: 'DELETE',
      path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}/history/{riskyServicePrincipalHistoryItem-id}',
      tags: ['identityProtection.riskyServicePrincipal'],
      summary: 'Delete navigation property history for identityProtection',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'riskyServicePrincipal-id': v.string(),
        'riskyServicePrincipalHistoryItem-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId =
  os
    .route({
      method: 'PATCH',
      path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}/history/{riskyServicePrincipalHistoryItem-id}',
      tags: ['identityProtection.riskyServicePrincipal'],
      summary: 'Update the navigation property history in identityProtection',
    })
    .input(
      v.object({
        'riskyServicePrincipal-id': v.string(),
        'riskyServicePrincipalHistoryItem-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyUsers = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyUsers',
    tags: ['identityProtection.riskyUser'],
    summary: 'List riskyUsers',
    description: 'Get a list of the riskyUser objects and their properties.',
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
              'isDeleted',
              'isDeleted desc',
              'isProcessing',
              'isProcessing desc',
              'riskDetail',
              'riskDetail desc',
              'riskLastUpdatedDateTime',
              'riskLastUpdatedDateTime desc',
              'riskLevel',
              'riskLevel desc',
              'riskState',
              'riskState desc',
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
              'isDeleted',
              'isProcessing',
              'riskDetail',
              'riskLastUpdatedDateTime',
              'riskLevel',
              'riskState',
              'userDisplayName',
              'userPrincipalName',
              'history',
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
          v.array(v.picklist(['*', 'history'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProtectionRiskyUsers = os
  .route({
    method: 'POST',
    path: '/identityProtection/riskyUsers',
    tags: ['identityProtection.riskyUser'],
    summary: 'Create new navigation property to riskyUsers for identityProtection',
    successStatus: 201,
  })
  .input(MicrosoftGraphRiskyUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyUsersCount = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyUsers/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProtectionRiskyUsersMicrosoftGraphConfirmCompromised = os
  .route({
    method: 'POST',
    path: '/identityProtection/riskyUsers/microsoft.graph.confirmCompromised',
    tags: ['identityProtection.Actions'],
    summary: 'Invoke action confirmCompromised',
    description:
      "Confirm one or more riskyUser objects as compromised. This action sets the targeted user's risk level to high.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.partial(v.object({ userIds: v.array(v.nullable(v.string())) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProtectionRiskyUsersMicrosoftGraphDismiss = os
  .route({
    method: 'POST',
    path: '/identityProtection/riskyUsers/microsoft.graph.dismiss',
    tags: ['identityProtection.Actions'],
    summary: 'Invoke action dismiss',
    description:
      "Dismiss the risk of one or more riskyUser objects. This action sets the targeted user's risk level to none.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.partial(v.object({ userIds: v.array(v.nullable(v.string())) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyUsersRiskyUserId = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyUsers/{riskyUser-id}',
    tags: ['identityProtection.riskyUser'],
    summary: 'Get riskyUsers from identityProtection',
    description: 'Users that are flagged as at-risk by Azure AD Identity Protection.',
  })
  .input(
    v.object({
      'riskyUser-id': v.string(),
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
              'isDeleted',
              'isProcessing',
              'riskDetail',
              'riskLastUpdatedDateTime',
              'riskLevel',
              'riskState',
              'userDisplayName',
              'userPrincipalName',
              'history',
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
          v.array(v.picklist(['*', 'history'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityProtectionRiskyUsersRiskyUserId = os
  .route({
    method: 'DELETE',
    path: '/identityProtection/riskyUsers/{riskyUser-id}',
    tags: ['identityProtection.riskyUser'],
    summary: 'Delete navigation property riskyUsers for identityProtection',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'riskyUser-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionRiskyUsersRiskyUserId = os
  .route({
    method: 'PATCH',
    path: '/identityProtection/riskyUsers/{riskyUser-id}',
    tags: ['identityProtection.riskyUser'],
    summary: 'Update the navigation property riskyUsers in identityProtection',
  })
  .input(v.object({ 'riskyUser-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyUsersRiskyUserIdHistory = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyUsers/{riskyUser-id}/history',
    tags: ['identityProtection.riskyUser'],
    summary: 'Get history',
    description: 'Read the properties and relationships of a riskyUserHistoryItem object.',
  })
  .input(
    v.object({
      'riskyUser-id': v.string(),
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
              'isDeleted',
              'isDeleted desc',
              'isProcessing',
              'isProcessing desc',
              'riskDetail',
              'riskDetail desc',
              'riskLastUpdatedDateTime',
              'riskLastUpdatedDateTime desc',
              'riskLevel',
              'riskLevel desc',
              'riskState',
              'riskState desc',
              'userDisplayName',
              'userDisplayName desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'activity',
              'activity desc',
              'initiatedBy',
              'initiatedBy desc',
              'userId',
              'userId desc',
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
              'isDeleted',
              'isProcessing',
              'riskDetail',
              'riskLastUpdatedDateTime',
              'riskLevel',
              'riskState',
              'userDisplayName',
              'userPrincipalName',
              'activity',
              'initiatedBy',
              'userId',
              'history',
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
          v.array(v.picklist(['*', 'history'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProtectionRiskyUsersRiskyUserIdHistory = os
  .route({
    method: 'POST',
    path: '/identityProtection/riskyUsers/{riskyUser-id}/history',
    tags: ['identityProtection.riskyUser'],
    summary: 'Create new navigation property to history for identityProtection',
    successStatus: 201,
  })
  .input(v.object({ 'riskyUser-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyUsersRiskyUserIdHistoryCount = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyUsers/{riskyUser-id}/history/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'riskyUser-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyUsers/{riskyUser-id}/history/{riskyUserHistoryItem-id}',
    tags: ['identityProtection.riskyUser'],
    summary: 'Get history from identityProtection',
    description: 'The activity related to user risk level change',
  })
  .input(
    v.object({
      'riskyUser-id': v.string(),
      'riskyUserHistoryItem-id': v.string(),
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
              'isDeleted',
              'isProcessing',
              'riskDetail',
              'riskLastUpdatedDateTime',
              'riskLevel',
              'riskState',
              'userDisplayName',
              'userPrincipalName',
              'activity',
              'initiatedBy',
              'userId',
              'history',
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
          v.array(v.picklist(['*', 'history'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId = os
  .route({
    method: 'DELETE',
    path: '/identityProtection/riskyUsers/{riskyUser-id}/history/{riskyUserHistoryItem-id}',
    tags: ['identityProtection.riskyUser'],
    summary: 'Delete navigation property history for identityProtection',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'riskyUser-id': v.string(), 'riskyUserHistoryItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId = os
  .route({
    method: 'PATCH',
    path: '/identityProtection/riskyUsers/{riskyUser-id}/history/{riskyUserHistoryItem-id}',
    tags: ['identityProtection.riskyUser'],
    summary: 'Update the navigation property history in identityProtection',
  })
  .input(v.object({ 'riskyUser-id': v.string(), 'riskyUserHistoryItem-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionServicePrincipalRiskDetections = os
  .route({
    method: 'GET',
    path: '/identityProtection/servicePrincipalRiskDetections',
    tags: ['identityProtection.servicePrincipalRiskDetection'],
    summary: 'List servicePrincipalRiskDetections',
    description:
      'Retrieve the properties of a collection of servicePrincipalRiskDetection objects.',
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
              'additionalInfo',
              'additionalInfo desc',
              'appId',
              'appId desc',
              'correlationId',
              'correlationId desc',
              'detectedDateTime',
              'detectedDateTime desc',
              'detectionTimingType',
              'detectionTimingType desc',
              'ipAddress',
              'ipAddress desc',
              'keyIds',
              'keyIds desc',
              'lastUpdatedDateTime',
              'lastUpdatedDateTime desc',
              'location',
              'location desc',
              'requestId',
              'requestId desc',
              'riskDetail',
              'riskDetail desc',
              'riskEventType',
              'riskEventType desc',
              'riskLevel',
              'riskLevel desc',
              'riskState',
              'riskState desc',
              'servicePrincipalDisplayName',
              'servicePrincipalDisplayName desc',
              'servicePrincipalId',
              'servicePrincipalId desc',
              'source',
              'source desc',
              'tokenIssuerType',
              'tokenIssuerType desc',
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
              'additionalInfo',
              'appId',
              'correlationId',
              'detectedDateTime',
              'detectionTimingType',
              'ipAddress',
              'keyIds',
              'lastUpdatedDateTime',
              'location',
              'requestId',
              'riskDetail',
              'riskEventType',
              'riskLevel',
              'riskState',
              'servicePrincipalDisplayName',
              'servicePrincipalId',
              'source',
              'tokenIssuerType',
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

export const postIdentityProtectionServicePrincipalRiskDetections = os
  .route({
    method: 'POST',
    path: '/identityProtection/servicePrincipalRiskDetections',
    tags: ['identityProtection.servicePrincipalRiskDetection'],
    summary:
      'Create new navigation property to servicePrincipalRiskDetections for identityProtection',
    successStatus: 201,
  })
  .input(MicrosoftGraphServicePrincipalRiskDetectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionServicePrincipalRiskDetectionsCount = os
  .route({
    method: 'GET',
    path: '/identityProtection/servicePrincipalRiskDetections/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId = os
  .route({
    method: 'GET',
    path: '/identityProtection/servicePrincipalRiskDetections/{servicePrincipalRiskDetection-id}',
    tags: ['identityProtection.servicePrincipalRiskDetection'],
    summary: 'Get servicePrincipalRiskDetections from identityProtection',
    description:
      'Represents information about detected at-risk service principals in an Azure AD tenant.',
  })
  .input(
    v.object({
      'servicePrincipalRiskDetection-id': v.string(),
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
              'additionalInfo',
              'appId',
              'correlationId',
              'detectedDateTime',
              'detectionTimingType',
              'ipAddress',
              'keyIds',
              'lastUpdatedDateTime',
              'location',
              'requestId',
              'riskDetail',
              'riskEventType',
              'riskLevel',
              'riskState',
              'servicePrincipalDisplayName',
              'servicePrincipalId',
              'source',
              'tokenIssuerType',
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

export const deleteIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId =
  os
    .route({
      method: 'DELETE',
      path: '/identityProtection/servicePrincipalRiskDetections/{servicePrincipalRiskDetection-id}',
      tags: ['identityProtection.servicePrincipalRiskDetection'],
      summary: 'Delete navigation property servicePrincipalRiskDetections for identityProtection',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'servicePrincipalRiskDetection-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId =
  os
    .route({
      method: 'PATCH',
      path: '/identityProtection/servicePrincipalRiskDetections/{servicePrincipalRiskDetection-id}',
      tags: ['identityProtection.servicePrincipalRiskDetection'],
      summary:
        'Update the navigation property servicePrincipalRiskDetections in identityProtection',
    })
    .input(v.object({ 'servicePrincipalRiskDetection-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
