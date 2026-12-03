import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'directoryAudits', 'provisioning', 'signIns'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'directoryAudits', 'provisioning', 'signIns'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphAuditLogRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogs: t.procedure
    .input(MicrosoftGraphAuditLogRootSchema)
    .output(MicrosoftGraphAuditLogRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsDirectoryAudits: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphDirectoryAuditCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditLogsDirectoryAudits: t.procedure
    .input(MicrosoftGraphDirectoryAuditSchema)
    .output(MicrosoftGraphDirectoryAuditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsDirectoryAuditsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(
      v.object({
        'directoryAudit-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphDirectoryAuditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(v.object({ 'directoryAudit-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(v.object({ 'directoryAudit-id': v.string(), body: MicrosoftGraphDirectoryAuditSchema }))
    .output(MicrosoftGraphDirectoryAuditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioning: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphProvisioningObjectSummaryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditLogsProvisioning: t.procedure
    .input(MicrosoftGraphProvisioningObjectSummarySchema)
    .output(MicrosoftGraphProvisioningObjectSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioningCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(
      v.object({
        'provisioningObjectSummary-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphProvisioningObjectSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(v.object({ 'provisioningObjectSummary-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(
      v.object({
        'provisioningObjectSummary-id': v.string(),
        body: MicrosoftGraphProvisioningObjectSummarySchema,
      }),
    )
    .output(MicrosoftGraphProvisioningObjectSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignIns: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphSignInCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuditLogsSignIns: t.procedure
    .input(MicrosoftGraphSignInSchema)
    .output(MicrosoftGraphSignInSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignInsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignInsSignInId: t.procedure
    .input(
      v.object({
        'signIn-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
    .output(MicrosoftGraphSignInSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsSignInsSignInId: t.procedure
    .input(v.object({ 'signIn-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsSignInsSignInId: t.procedure
    .input(v.object({ 'signIn-id': v.string(), body: MicrosoftGraphSignInSchema }))
    .output(MicrosoftGraphSignInSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
