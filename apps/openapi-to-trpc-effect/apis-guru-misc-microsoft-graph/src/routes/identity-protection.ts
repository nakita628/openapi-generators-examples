import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'riskDetections',
                'riskyServicePrincipals',
                'riskyUsers',
                'servicePrincipalRiskDetections',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '*',
                'riskDetections',
                'riskyServicePrincipals',
                'riskyUsers',
                'servicePrincipalRiskDetections',
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProtectionRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtection: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProtectionRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphIdentityProtectionRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskDetections: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskDetectionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskDetections: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphRiskDetectionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskDetectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskDetectionsCount: t.procedure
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
  getIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskDetection-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskDetectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'riskDetection-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskDetectionsRiskDetectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskDetection-id': Schema.String,
          body: MicrosoftGraphRiskDetectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskDetectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipals: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'history'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyServicePrincipalCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipals: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphRiskyServicePrincipalSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyServicePrincipalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsCount: t.procedure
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
  postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphConfirmCompromised: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          servicePrincipalIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsMicrosoftGraphDismiss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          servicePrincipalIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyServicePrincipal-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'history'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyServicePrincipalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'riskyServicePrincipal-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyServicePrincipal-id': Schema.String,
          body: MicrosoftGraphRiskyServicePrincipalSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyServicePrincipalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyServicePrincipal-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'history'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphRiskyServicePrincipalHistoryItemCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyServicePrincipal-id': Schema.String,
          body: MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyServicePrincipal-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'riskyServicePrincipal-id': Schema.String,
            'riskyServicePrincipalHistoryItem-id': Schema.String,
            $select: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
              ).check(Schema.isUnique()),
            ),
            $expand: Schema.optionalKey(
              Schema.Array(Schema.Literals(['*', 'history'])).check(Schema.isUnique()),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'riskyServicePrincipal-id': Schema.String,
            'riskyServicePrincipalHistoryItem-id': Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityProtectionRiskyServicePrincipalsRiskyServicePrincipalIdHistoryRiskyServicePrincipalHistoryItemId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'riskyServicePrincipal-id': Schema.String,
            'riskyServicePrincipalHistoryItem-id': Schema.String,
            body: MicrosoftGraphRiskyServicePrincipalHistoryItemSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyServicePrincipalHistoryItemSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityProtectionRiskyUsers: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'history'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyUserCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsers: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphRiskyUserSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersCount: t.procedure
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
  postIdentityProtectionRiskyUsersMicrosoftGraphConfirmCompromised: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersMicrosoftGraphDismiss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userIds: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyUser-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'history'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'riskyUser-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyUsersRiskyUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'riskyUser-id': Schema.String, body: MicrosoftGraphRiskyUserSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyUser-id': Schema.String,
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'history'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyUserHistoryItemCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionRiskyUsersRiskyUserIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyUser-id': Schema.String,
          body: MicrosoftGraphRiskyUserHistoryItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyUserHistoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistoryCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyUser-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyUser-id': Schema.String,
          'riskyUserHistoryItem-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'history'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyUserHistoryItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'riskyUser-id': Schema.String, 'riskyUserHistoryItem-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionRiskyUsersRiskyUserIdHistoryRiskyUserHistoryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'riskyUser-id': Schema.String,
          'riskyUserHistoryItem-id': Schema.String,
          body: MicrosoftGraphRiskyUserHistoryItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphRiskyUserHistoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetections: t.procedure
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        MicrosoftGraphServicePrincipalRiskDetectionCollectionResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityProtectionServicePrincipalRiskDetections: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalRiskDetectionSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalRiskDetectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityProtectionServicePrincipalRiskDetectionsCount: t.procedure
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
  getIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipalRiskDetection-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalRiskDetectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'servicePrincipalRiskDetection-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityProtectionServicePrincipalRiskDetectionsServicePrincipalRiskDetectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'servicePrincipalRiskDetection-id': Schema.String,
          body: MicrosoftGraphServicePrincipalRiskDetectionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphServicePrincipalRiskDetectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
