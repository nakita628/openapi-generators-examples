import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $select: z
          .array(z.enum(['id', 'directoryAudits', 'provisioning', 'signIns']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'directoryAudits', 'provisioning', 'signIns']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(
      z.object({
        'directoryAudit-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryAuditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(z.object({ 'directoryAudit-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsDirectoryAuditsDirectoryAuditId: t.procedure
    .input(z.object({ 'directoryAudit-id': z.string(), body: MicrosoftGraphDirectoryAuditSchema }))
    .output(MicrosoftGraphDirectoryAuditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioning: t.procedure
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(
      z.object({
        'provisioningObjectSummary-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphProvisioningObjectSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(z.object({ 'provisioningObjectSummary-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsProvisioningProvisioningObjectSummaryId: t.procedure
    .input(
      z.object({
        'provisioningObjectSummary-id': z.string(),
        body: MicrosoftGraphProvisioningObjectSummarySchema,
      }),
    )
    .output(MicrosoftGraphProvisioningObjectSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignIns: t.procedure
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuditLogsSignInsSignInId: t.procedure
    .input(
      z.object({
        'signIn-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphSignInSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuditLogsSignInsSignInId: t.procedure
    .input(z.object({ 'signIn-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuditLogsSignInsSignInId: t.procedure
    .input(z.object({ 'signIn-id': z.string(), body: MicrosoftGraphSignInSchema }))
    .output(MicrosoftGraphSignInSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
