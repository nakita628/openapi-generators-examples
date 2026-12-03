import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'riskDetections',
                  'riskyServicePrincipals',
                  'riskyUsers',
                  'servicePrincipalRiskDetections',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  '*',
                  'riskDetections',
                  'riskyServicePrincipals',
                  'riskyUsers',
                  'servicePrincipalRiskDetections',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
    z.object({
      'riskDetection-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'riskDetection-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionRiskDetectionsRiskDetectionId = os
  .route({
    method: 'PATCH',
    path: '/identityProtection/riskDetections/{riskDetection-id}',
    tags: ['identityProtection.riskDetection'],
    summary: 'Update the navigation property riskDetections in identityProtection',
  })
  .input(z.object({ 'riskDetection-id': z.string() }))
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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'history'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
  .input(z.object({ servicePrincipalIds: z.array(z.string().nullable()).exactOptional() }))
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
  .input(z.object({ servicePrincipalIds: z.array(z.string().nullable()).exactOptional() }))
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
    z.object({
      'riskyServicePrincipal-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'history'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'riskyServicePrincipal-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId = os
  .route({
    method: 'PATCH',
    path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}',
    tags: ['identityProtection.riskyServicePrincipal'],
    summary: 'Update the navigation property riskyServicePrincipals in identityProtection',
  })
  .input(z.object({ 'riskyServicePrincipal-id': z.string() }))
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
    z.object({
      'riskyServicePrincipal-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'history'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'riskyServicePrincipal-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryCount = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyServicePrincipals/{riskyServicePrincipal-id}/history/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'riskyServicePrincipal-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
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
      z.object({
        'riskyServicePrincipal-id': z.string(),
        'riskyServicePrincipalHistoryItem-id': z.string(),
        $select: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum([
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
                )
                .refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        $expand: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['*', 'history'])).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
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
      z.object({
        'riskyServicePrincipal-id': z.string(),
        'riskyServicePrincipalHistoryItem-id': z.string(),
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
      z.object({
        'riskyServicePrincipal-id': z.string(),
        'riskyServicePrincipalHistoryItem-id': z.string(),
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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'history'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
  .input(z.object({ userIds: z.array(z.string().nullable()).exactOptional() }))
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
  .input(z.object({ userIds: z.array(z.string().nullable()).exactOptional() }))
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
    z.object({
      'riskyUser-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'history'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'riskyUser-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionRiskyUsersRiskyUserId = os
  .route({
    method: 'PATCH',
    path: '/identityProtection/riskyUsers/{riskyUser-id}',
    tags: ['identityProtection.riskyUser'],
    summary: 'Update the navigation property riskyUsers in identityProtection',
  })
  .input(z.object({ 'riskyUser-id': z.string() }))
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
    z.object({
      'riskyUser-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'history'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'riskyUser-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProtectionRiskyUsersRiskyUserIdHistoryCount = os
  .route({
    method: 'GET',
    path: '/identityProtection/riskyUsers/{riskyUser-id}/history/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'riskyUser-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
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
    z.object({
      'riskyUser-id': z.string(),
      'riskyUserHistoryItem-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['*', 'history'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'riskyUser-id': z.string(), 'riskyUserHistoryItem-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId = os
  .route({
    method: 'PATCH',
    path: '/identityProtection/riskyUsers/{riskyUser-id}/history/{riskyUserHistoryItem-id}',
    tags: ['identityProtection.riskyUser'],
    summary: 'Update the navigation property history in identityProtection',
  })
  .input(z.object({ 'riskyUser-id': z.string(), 'riskyUserHistoryItem-id': z.string() }))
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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
    z.object({
      'servicePrincipalRiskDetection-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
    .input(z.object({ 'servicePrincipalRiskDetection-id': z.string() }))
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
    .input(z.object({ 'servicePrincipalRiskDetection-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
