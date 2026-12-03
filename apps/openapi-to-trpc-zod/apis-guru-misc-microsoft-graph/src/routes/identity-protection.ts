import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphIdentityProtectionRootSchema,
  MicrosoftGraphRiskDetectionCollectionResponseSchema,
  MicrosoftGraphRiskDetectionSchema,
  MicrosoftGraphRiskyServicePrincipalCollectionResponseSchema,
  MicrosoftGraphRiskyServicePrincipalHistoryItemCollectionResponseSchema,
  MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
  MicrosoftGraphRiskyServicePrincipalSchema,
  MicrosoftGraphRiskyUserCollectionResponseSchema,
  MicrosoftGraphRiskyUserHistoryItemCollectionResponseSchema,
  MicrosoftGraphRiskyUserHistoryItemSchema,
  MicrosoftGraphRiskyUserSchema,
  MicrosoftGraphServicePrincipalRiskDetectionCollectionResponseSchema,
  MicrosoftGraphServicePrincipalRiskDetectionSchema,
} from '../components'

const t = initTRPC.create()

export const identityProtectionRouter = t.router({
  getIdentityProtection: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'riskDetections',
              'riskyServicePrincipals',
              'riskyUsers',
              'servicePrincipalRiskDetections',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'riskDetections',
              'riskyServicePrincipals',
              'riskyUsers',
              'servicePrincipalRiskDetections',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphIdentityProtectionRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtection: t.procedure
    .input(MicrosoftGraphIdentityProtectionRootSchema)
    .output(MicrosoftGraphIdentityProtectionRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskDetections: t.procedure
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRiskDetectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskDetections: t.procedure
    .input(MicrosoftGraphRiskDetectionSchema)
    .output(MicrosoftGraphRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskDetectionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(
      z.object({
        'riskDetection-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRiskDetectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(z.object({ 'riskDetection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(z.object({ 'riskDetection-id': z.string(), body: MicrosoftGraphRiskDetectionSchema }))
    .output(MicrosoftGraphRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipals: t.procedure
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'history']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipals: t.procedure
    .input(MicrosoftGraphRiskyServicePrincipalSchema)
    .output(MicrosoftGraphRiskyServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphConfirmCompromised: t.procedure
    .input(z.object({ servicePrincipalIds: z.array(z.string().nullable()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphDismiss: t.procedure
    .input(z.object({ servicePrincipalIds: z.array(z.string().nullable()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(
      z.object({
        'riskyServicePrincipal-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'history']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(z.object({ 'riskyServicePrincipal-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(
      z.object({
        'riskyServicePrincipal-id': z.string(),
        body: MicrosoftGraphRiskyServicePrincipalSchema,
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory: t.procedure
    .input(
      z.object({
        'riskyServicePrincipal-id': z.string(),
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'history']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalHistoryItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory: t.procedure
    .input(
      z.object({
        'riskyServicePrincipal-id': z.string(),
        body: MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryCount: t.procedure
    .input(
      z.object({
        'riskyServicePrincipal-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        z.object({
          'riskyServicePrincipal-id': z.string(),
          'riskyServicePrincipalHistoryItem-id': z.string(),
          $select: z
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
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'history']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        z.object({
          'riskyServicePrincipal-id': z.string(),
          'riskyServicePrincipalHistoryItem-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        z.object({
          'riskyServicePrincipal-id': z.string(),
          'riskyServicePrincipalHistoryItem-id': z.string(),
          body: MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
        }),
      )
      .output(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityProtectionRiskyUsers: t.procedure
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'history']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRiskyUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsers: t.procedure
    .input(MicrosoftGraphRiskyUserSchema)
    .output(MicrosoftGraphRiskyUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersMicrosoftGraphConfirmCompromised: t.procedure
    .input(z.object({ userIds: z.array(z.string().nullable()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersMicrosoftGraphDismiss: t.procedure
    .input(z.object({ userIds: z.array(z.string().nullable()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(
      z.object({
        'riskyUser-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'history']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRiskyUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(z.object({ 'riskyUser-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(z.object({ 'riskyUser-id': z.string(), body: MicrosoftGraphRiskyUserSchema }))
    .output(MicrosoftGraphRiskyUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistory: t.procedure
    .input(
      z.object({
        'riskyUser-id': z.string(),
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'history']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRiskyUserHistoryItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersRiskyUserIdHistory: t.procedure
    .input(z.object({ 'riskyUser-id': z.string(), body: MicrosoftGraphRiskyUserHistoryItemSchema }))
    .output(MicrosoftGraphRiskyUserHistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistoryCount: t.procedure
    .input(
      z.object({
        'riskyUser-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(
      z.object({
        'riskyUser-id': z.string(),
        'riskyUserHistoryItem-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'history']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRiskyUserHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(z.object({ 'riskyUser-id': z.string(), 'riskyUserHistoryItem-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(
      z.object({
        'riskyUser-id': z.string(),
        'riskyUserHistoryItem-id': z.string(),
        body: MicrosoftGraphRiskyUserHistoryItemSchema,
      }),
    )
    .output(MicrosoftGraphRiskyUserHistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetections: t.procedure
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServicePrincipalRiskDetectionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionServicePrincipalRiskDetections: t.procedure
    .input(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .output(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetectionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(
      z.object({
        'servicePrincipalRiskDetection-id': z.string(),
        $select: z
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
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(z.object({ 'servicePrincipalRiskDetection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(
      z.object({
        'servicePrincipalRiskDetection-id': z.string(),
        body: MicrosoftGraphServicePrincipalRiskDetectionSchema,
      }),
    )
    .output(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
