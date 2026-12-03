import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MicrosoftGraphAuditLogRootSchema,
  MicrosoftGraphDirectoryAuditCollectionResponseSchema,
  MicrosoftGraphDirectoryAuditSchema,
  MicrosoftGraphProvisioningObjectSummaryCollectionResponseSchema,
  MicrosoftGraphProvisioningObjectSummarySchema,
  MicrosoftGraphSignInCollectionResponseSchema,
  MicrosoftGraphSignInSchema,
} from '../components'

const t = initTRPC.create()

export const auditLogsRouter = t.router({
  getAuditLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['id', 'directoryAudits', 'provisioning', 'signIns']),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['*', 'directoryAudits', 'provisioning', 'signIns']),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuditLogRootSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogs: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAuditLogRootSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAuditLogRootSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsDirectoryAudits: t.procedure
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
                'activityDateTime',
                'activityDateTime desc',
                'activityDisplayName',
                'activityDisplayName desc',
                'additionalDetails',
                'additionalDetails desc',
                'category',
                'category desc',
                'correlationId',
                'correlationId desc',
                'initiatedBy',
                'initiatedBy desc',
                'loggedByService',
                'loggedByService desc',
                'operationType',
                'operationType desc',
                'result',
                'result desc',
                'resultReason',
                'resultReason desc',
                'targetResources',
                'targetResources desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activityDateTime',
                'activityDisplayName',
                'additionalDetails',
                'category',
                'correlationId',
                'initiatedBy',
                'loggedByService',
                'operationType',
                'result',
                'resultReason',
                'targetResources',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryAuditCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditLogsDirectoryAudits: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryAuditSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryAuditSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsDirectoryAuditsCount: t.procedure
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
  getAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'directoryAudit-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activityDateTime',
                'activityDisplayName',
                'additionalDetails',
                'category',
                'correlationId',
                'initiatedBy',
                'loggedByService',
                'operationType',
                'result',
                'resultReason',
                'targetResources',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryAuditSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'directoryAudit-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'directoryAudit-id': Schema.String,
          body: MicrosoftGraphDirectoryAuditSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphDirectoryAuditSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioning: t.procedure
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
                'activityDateTime',
                'activityDateTime desc',
                'changeId',
                'changeId desc',
                'cycleId',
                'cycleId desc',
                'durationInMilliseconds',
                'durationInMilliseconds desc',
                'initiatedBy',
                'initiatedBy desc',
                'jobId',
                'jobId desc',
                'modifiedProperties',
                'modifiedProperties desc',
                'provisioningAction',
                'provisioningAction desc',
                'provisioningStatusInfo',
                'provisioningStatusInfo desc',
                'provisioningSteps',
                'provisioningSteps desc',
                'servicePrincipal',
                'servicePrincipal desc',
                'sourceIdentity',
                'sourceIdentity desc',
                'sourceSystem',
                'sourceSystem desc',
                'targetIdentity',
                'targetIdentity desc',
                'targetSystem',
                'targetSystem desc',
                'tenantId',
                'tenantId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activityDateTime',
                'changeId',
                'cycleId',
                'durationInMilliseconds',
                'initiatedBy',
                'jobId',
                'modifiedProperties',
                'provisioningAction',
                'provisioningStatusInfo',
                'provisioningSteps',
                'servicePrincipal',
                'sourceIdentity',
                'sourceSystem',
                'targetIdentity',
                'targetSystem',
                'tenantId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(MicrosoftGraphProvisioningObjectSummaryCollectionResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditLogsProvisioning: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphProvisioningObjectSummarySchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphProvisioningObjectSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioningCount: t.procedure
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
  getAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'provisioningObjectSummary-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'activityDateTime',
                'changeId',
                'cycleId',
                'durationInMilliseconds',
                'initiatedBy',
                'jobId',
                'modifiedProperties',
                'provisioningAction',
                'provisioningStatusInfo',
                'provisioningSteps',
                'servicePrincipal',
                'sourceIdentity',
                'sourceSystem',
                'targetIdentity',
                'targetSystem',
                'tenantId',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphProvisioningObjectSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'provisioningObjectSummary-id': Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'provisioningObjectSummary-id': Schema.String,
          body: MicrosoftGraphProvisioningObjectSummarySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphProvisioningObjectSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignIns: t.procedure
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
                'appDisplayName',
                'appDisplayName desc',
                'appId',
                'appId desc',
                'appliedConditionalAccessPolicies',
                'appliedConditionalAccessPolicies desc',
                'clientAppUsed',
                'clientAppUsed desc',
                'conditionalAccessStatus',
                'conditionalAccessStatus desc',
                'correlationId',
                'correlationId desc',
                'createdDateTime',
                'createdDateTime desc',
                'deviceDetail',
                'deviceDetail desc',
                'ipAddress',
                'ipAddress desc',
                'isInteractive',
                'isInteractive desc',
                'location',
                'location desc',
                'resourceDisplayName',
                'resourceDisplayName desc',
                'resourceId',
                'resourceId desc',
                'riskDetail',
                'riskDetail desc',
                'riskEventTypes',
                'riskEventTypes desc',
                'riskEventTypes_v2',
                'riskEventTypes_v2 desc',
                'riskLevelAggregated',
                'riskLevelAggregated desc',
                'riskLevelDuringSignIn',
                'riskLevelDuringSignIn desc',
                'riskState',
                'riskState desc',
                'status',
                'status desc',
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
                'appDisplayName',
                'appId',
                'appliedConditionalAccessPolicies',
                'clientAppUsed',
                'conditionalAccessStatus',
                'correlationId',
                'createdDateTime',
                'deviceDetail',
                'ipAddress',
                'isInteractive',
                'location',
                'resourceDisplayName',
                'resourceId',
                'riskDetail',
                'riskEventTypes',
                'riskEventTypes_v2',
                'riskLevelAggregated',
                'riskLevelDuringSignIn',
                'riskState',
                'status',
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSignInCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditLogsSignIns: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphSignInSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSignInSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignInsCount: t.procedure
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
  getAuditLogsSignInsSignInId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'signIn-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'appDisplayName',
                'appId',
                'appliedConditionalAccessPolicies',
                'clientAppUsed',
                'conditionalAccessStatus',
                'correlationId',
                'createdDateTime',
                'deviceDetail',
                'ipAddress',
                'isInteractive',
                'location',
                'resourceDisplayName',
                'resourceId',
                'riskDetail',
                'riskEventTypes',
                'riskEventTypes_v2',
                'riskLevelAggregated',
                'riskLevelDuringSignIn',
                'riskState',
                'status',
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
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSignInSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsSignInsSignInId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'signIn-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsSignInsSignInId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'signIn-id': Schema.String, body: MicrosoftGraphSignInSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphSignInSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
