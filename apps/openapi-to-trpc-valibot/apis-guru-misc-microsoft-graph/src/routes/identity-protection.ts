import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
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
          $expand: v.pipe(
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
        }),
      ),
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(
      v.object({
        'riskDetection-id': v.string(),
        $select: v.optional(
          v.pipe(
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
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRiskDetectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(v.object({ 'riskDetection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(v.object({ 'riskDetection-id': v.string(), body: MicrosoftGraphRiskDetectionSchema }))
    .output(MicrosoftGraphRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipals: t.procedure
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.picklist(['*', 'history'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphConfirmCompromised: t.procedure
    .input(v.partial(v.object({ servicePrincipalIds: v.array(v.nullable(v.string())) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphDismiss: t.procedure
    .input(v.partial(v.object({ servicePrincipalIds: v.array(v.nullable(v.string())) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(
      v.object({
        'riskyServicePrincipal-id': v.string(),
        $select: v.optional(
          v.pipe(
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
            v.array(v.picklist(['*', 'history'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(v.object({ 'riskyServicePrincipal-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(
      v.object({
        'riskyServicePrincipal-id': v.string(),
        body: MicrosoftGraphRiskyServicePrincipalSchema,
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory: t.procedure
    .input(
      v.object({
        'riskyServicePrincipal-id': v.string(),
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
            v.array(v.picklist(['*', 'history'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalHistoryItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory: t.procedure
    .input(
      v.object({
        'riskyServicePrincipal-id': v.string(),
        body: MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
      }),
    )
    .output(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryCount: t.procedure
    .input(
      v.object({
        'riskyServicePrincipal-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        v.object({
          'riskyServicePrincipal-id': v.string(),
          'riskyServicePrincipalHistoryItem-id': v.string(),
          $select: v.optional(
            v.pipe(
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
              v.array(v.picklist(['*', 'history'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        v.object({
          'riskyServicePrincipal-id': v.string(),
          'riskyServicePrincipalHistoryItem-id': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        v.object({
          'riskyServicePrincipal-id': v.string(),
          'riskyServicePrincipalHistoryItem-id': v.string(),
          body: MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
        }),
      )
      .output(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityProtectionRiskyUsers: t.procedure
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.picklist(['*', 'history'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersMicrosoftGraphConfirmCompromised: t.procedure
    .input(v.partial(v.object({ userIds: v.array(v.nullable(v.string())) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersMicrosoftGraphDismiss: t.procedure
    .input(v.partial(v.object({ userIds: v.array(v.nullable(v.string())) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(
      v.object({
        'riskyUser-id': v.string(),
        $select: v.optional(
          v.pipe(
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
            v.array(v.picklist(['*', 'history'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRiskyUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(v.object({ 'riskyUser-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(v.object({ 'riskyUser-id': v.string(), body: MicrosoftGraphRiskyUserSchema }))
    .output(MicrosoftGraphRiskyUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistory: t.procedure
    .input(
      v.object({
        'riskyUser-id': v.string(),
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
            v.array(v.picklist(['*', 'history'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRiskyUserHistoryItemCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersRiskyUserIdHistory: t.procedure
    .input(v.object({ 'riskyUser-id': v.string(), body: MicrosoftGraphRiskyUserHistoryItemSchema }))
    .output(MicrosoftGraphRiskyUserHistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistoryCount: t.procedure
    .input(
      v.object({
        'riskyUser-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(
      v.object({
        'riskyUser-id': v.string(),
        'riskyUserHistoryItem-id': v.string(),
        $select: v.optional(
          v.pipe(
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
            v.array(v.picklist(['*', 'history'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphRiskyUserHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(v.object({ 'riskyUser-id': v.string(), 'riskyUserHistoryItem-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(
      v.object({
        'riskyUser-id': v.string(),
        'riskyUserHistoryItem-id': v.string(),
        body: MicrosoftGraphRiskyUserHistoryItemSchema,
      }),
    )
    .output(MicrosoftGraphRiskyUserHistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetections: t.procedure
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
          $select: v.pipe(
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
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(
      v.object({
        'servicePrincipalRiskDetection-id': v.string(),
        $select: v.optional(
          v.pipe(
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
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(v.object({ 'servicePrincipalRiskDetection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(
      v.object({
        'servicePrincipalRiskDetection-id': v.string(),
        body: MicrosoftGraphServicePrincipalRiskDetectionSchema,
      }),
    )
    .output(MicrosoftGraphServicePrincipalRiskDetectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
