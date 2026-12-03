import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAppScopeSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphRbacApplicationSchema,
  MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleManagementSchema,
  MicrosoftGraphUnifiedRoleAssignmentCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
  MicrosoftGraphUnifiedRoleAssignmentSchema,
  MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleDefinitionSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestCollectionResponseSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
} from '../components'

const t = initTRPC.create()

export const roleManagementRouter = t.router({
  getRoleManagement: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.enum(['directory', 'entitlementManagement']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'directory', 'entitlementManagement']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRoleManagementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagement: t.procedure
    .input(MicrosoftGraphRoleManagementSchema)
    .output(MicrosoftGraphRoleManagementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectory: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'roleAssignments',
              'roleDefinitions',
              'roleAssignmentScheduleInstances',
              'roleAssignmentScheduleRequests',
              'roleAssignmentSchedules',
              'roleEligibilityScheduleInstances',
              'roleEligibilityScheduleRequests',
              'roleEligibilitySchedules',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'roleAssignments',
              'roleDefinitions',
              'roleAssignmentScheduleInstances',
              'roleAssignmentScheduleRequests',
              'roleAssignmentSchedules',
              'roleEligibilityScheduleInstances',
              'roleEligibilityScheduleRequests',
              'roleEligibilitySchedules',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRbacApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectory: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoleManagementDirectory: t.procedure
    .input(MicrosoftGraphRbacApplicationSchema)
    .output(MicrosoftGraphRbacApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstances: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'assignmentType',
              'assignmentType desc',
              'endDateTime',
              'endDateTime desc',
              'memberType',
              'memberType desc',
              'roleAssignmentOriginId',
              'roleAssignmentOriginId desc',
              'roleAssignmentScheduleId',
              'roleAssignmentScheduleId desc',
              'startDateTime',
              'startDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'directoryScopeId',
              'principalId',
              'roleDefinitionId',
              'assignmentType',
              'endDateTime',
              'memberType',
              'roleAssignmentOriginId',
              'roleAssignmentScheduleId',
              'startDateTime',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignmentScheduleInstances: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'assignmentType',
                'endDateTime',
                'memberType',
                'roleAssignmentOriginId',
                'roleAssignmentScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'assignmentType',
                'assignmentType desc',
                'endDateTime',
                'endDateTime desc',
                'memberType',
                'memberType desc',
                'roleAssignmentOriginId',
                'roleAssignmentOriginId desc',
                'roleAssignmentScheduleId',
                'roleAssignmentScheduleId desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleInstance-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'assignmentType',
                'endDateTime',
                'memberType',
                'roleAssignmentOriginId',
                'roleAssignmentScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(z.object({ 'unifiedRoleAssignmentScheduleInstance-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleInstance-id': z.string(),
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceIdActivatedUsing:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleInstance-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'endDateTime',
                'memberType',
                'roleEligibilityScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequests: t.procedure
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
              'approvalId',
              'approvalId desc',
              'completedDateTime',
              'completedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'customData',
              'customData desc',
              'status',
              'status desc',
              'action',
              'action desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'isValidationOnly',
              'isValidationOnly desc',
              'justification',
              'justification desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'scheduleInfo',
              'scheduleInfo desc',
              'targetScheduleId',
              'targetScheduleId desc',
              'ticketInfo',
              'ticketInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'activatedUsing',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'activatedUsing',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignmentScheduleRequests: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'approvalId',
                'approvalId desc',
                'completedDateTime',
                'completedDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'customData',
                'customData desc',
                'status',
                'status desc',
                'action',
                'action desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'isValidationOnly',
                'isValidationOnly desc',
                'justification',
                'justification desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scheduleInfo',
                'scheduleInfo desc',
                'targetScheduleId',
                'targetScheduleId desc',
                'ticketInfo',
                'ticketInfo desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(z.object({ 'unifiedRoleAssignmentScheduleRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdActivatedUsing:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'displayName', 'type']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(z.object({ 'unifiedRoleAssignmentScheduleRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'inheritsPermissionsFrom']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'assignmentType',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentSchedules: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'createdDateTime',
              'createdDateTime desc',
              'createdUsing',
              'createdUsing desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'status',
              'status desc',
              'assignmentType',
              'assignmentType desc',
              'memberType',
              'memberType desc',
              'scheduleInfo',
              'scheduleInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'assignmentType',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignmentSchedules: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentSchedulesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'assignmentType',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'appScopeId',
                'appScopeId desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdUsing',
                'createdUsing desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'status',
                'status desc',
                'assignmentType',
                'assignmentType desc',
                'memberType',
                'memberType desc',
                'scheduleInfo',
                'scheduleInfo desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignmentSchedule-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'assignmentType',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(z.object({ 'unifiedRoleAssignmentSchedule-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignmentSchedule-id': z.string(),
        body: MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleIdActivatedUsing:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentSchedule-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignments: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'condition',
              'condition desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'condition',
              'directoryScopeId',
              'principalId',
              'roleDefinitionId',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleAssignments: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'condition',
              'directoryScopeId',
              'principalId',
              'roleDefinitionId',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(z.object({ 'unifiedRoleAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        body: MicrosoftGraphUnifiedRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'type']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAppScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(z.object({ 'unifiedRoleAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(z.object({ 'unifiedRoleAssignment-id': z.string(), body: MicrosoftGraphAppScopeSchema }))
    .output(MicrosoftGraphAppScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdPrincipal: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'isBuiltIn',
              'isEnabled',
              'resourceScopes',
              'rolePermissions',
              'templateId',
              'version',
              'inheritsPermissionsFrom',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'inheritsPermissionsFrom']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitions: t.procedure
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'isBuiltIn',
              'isBuiltIn desc',
              'isEnabled',
              'isEnabled desc',
              'resourceScopes',
              'resourceScopes desc',
              'rolePermissions',
              'rolePermissions desc',
              'templateId',
              'templateId desc',
              'version',
              'version desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'isBuiltIn',
              'isEnabled',
              'resourceScopes',
              'rolePermissions',
              'templateId',
              'version',
              'inheritsPermissionsFrom',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'inheritsPermissionsFrom']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleDefinitions: t.procedure
    .input(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      z.object({
        'unifiedRoleDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'isBuiltIn',
              'isEnabled',
              'resourceScopes',
              'rolePermissions',
              'templateId',
              'version',
              'inheritsPermissionsFrom',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'inheritsPermissionsFrom']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(z.object({ 'unifiedRoleDefinition-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      z.object({
        'unifiedRoleDefinition-id': z.string(),
        body: MicrosoftGraphUnifiedRoleDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isBuiltIn',
                'isBuiltIn desc',
                'isEnabled',
                'isEnabled desc',
                'resourceScopes',
                'resourceScopes desc',
                'rolePermissions',
                'rolePermissions desc',
                'templateId',
                'templateId desc',
                'version',
                'version desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'inheritsPermissionsFrom']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromCount:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          'unifiedRoleDefinition-id1': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'inheritsPermissionsFrom']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          'unifiedRoleDefinition-id1': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          'unifiedRoleDefinition-id1': z.string(),
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstances: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'endDateTime',
              'endDateTime desc',
              'memberType',
              'memberType desc',
              'roleEligibilityScheduleId',
              'roleEligibilityScheduleId desc',
              'startDateTime',
              'startDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'directoryScopeId',
              'principalId',
              'roleDefinitionId',
              'endDateTime',
              'memberType',
              'roleEligibilityScheduleId',
              'startDateTime',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleEligibilityScheduleInstances: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'endDateTime',
                'memberType',
                'roleEligibilityScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'endDateTime',
                'endDateTime desc',
                'memberType',
                'memberType desc',
                'roleEligibilityScheduleId',
                'roleEligibilityScheduleId desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleInstance-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'endDateTime',
                'memberType',
                'roleEligibilityScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(z.object({ 'unifiedRoleEligibilityScheduleInstance-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleInstance-id': z.string(),
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequests: t.procedure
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
              'approvalId',
              'approvalId desc',
              'completedDateTime',
              'completedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'customData',
              'customData desc',
              'status',
              'status desc',
              'action',
              'action desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'isValidationOnly',
              'isValidationOnly desc',
              'justification',
              'justification desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'scheduleInfo',
              'scheduleInfo desc',
              'targetScheduleId',
              'targetScheduleId desc',
              'ticketInfo',
              'ticketInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleEligibilityScheduleRequests: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'approvalId',
                'approvalId desc',
                'completedDateTime',
                'completedDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'customData',
                'customData desc',
                'status',
                'status desc',
                'action',
                'action desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'isValidationOnly',
                'isValidationOnly desc',
                'justification',
                'justification desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scheduleInfo',
                'scheduleInfo desc',
                'targetScheduleId',
                'targetScheduleId desc',
                'ticketInfo',
                'ticketInfo desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(z.object({ 'unifiedRoleEligibilityScheduleRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdAppScope:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'displayName', 'type']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(z.object({ 'unifiedRoleEligibilityScheduleRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'inheritsPermissionsFrom']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilitySchedules: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'createdDateTime',
              'createdDateTime desc',
              'createdUsing',
              'createdUsing desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'status',
              'status desc',
              'memberType',
              'memberType desc',
              'scheduleInfo',
              'scheduleInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementDirectoryRoleEligibilitySchedules: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilitySchedulesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'appScopeId',
                'appScopeId desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdUsing',
                'createdUsing desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'status',
                'status desc',
                'memberType',
                'memberType desc',
                'scheduleInfo',
                'scheduleInfo desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(
      z.object({
        'unifiedRoleEligibilitySchedule-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(z.object({ 'unifiedRoleEligibilitySchedule-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(
      z.object({
        'unifiedRoleEligibilitySchedule-id': z.string(),
        body: MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagement: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
              'id',
              'roleAssignments',
              'roleDefinitions',
              'roleAssignmentScheduleInstances',
              'roleAssignmentScheduleRequests',
              'roleAssignmentSchedules',
              'roleEligibilityScheduleInstances',
              'roleEligibilityScheduleRequests',
              'roleEligibilitySchedules',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'roleAssignments',
              'roleDefinitions',
              'roleAssignmentScheduleInstances',
              'roleAssignmentScheduleRequests',
              'roleAssignmentSchedules',
              'roleEligibilityScheduleInstances',
              'roleEligibilityScheduleRequests',
              'roleEligibilitySchedules',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphRbacApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagement: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRoleManagementEntitlementManagement: t.procedure
    .input(MicrosoftGraphRbacApplicationSchema)
    .output(MicrosoftGraphRbacApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstances: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'assignmentType',
              'assignmentType desc',
              'endDateTime',
              'endDateTime desc',
              'memberType',
              'memberType desc',
              'roleAssignmentOriginId',
              'roleAssignmentOriginId desc',
              'roleAssignmentScheduleId',
              'roleAssignmentScheduleId desc',
              'startDateTime',
              'startDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'directoryScopeId',
              'principalId',
              'roleDefinitionId',
              'assignmentType',
              'endDateTime',
              'memberType',
              'roleAssignmentOriginId',
              'roleAssignmentScheduleId',
              'startDateTime',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignmentScheduleInstances: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'assignmentType',
                'endDateTime',
                'memberType',
                'roleAssignmentOriginId',
                'roleAssignmentScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'assignmentType',
                'assignmentType desc',
                'endDateTime',
                'endDateTime desc',
                'memberType',
                'memberType desc',
                'roleAssignmentOriginId',
                'roleAssignmentOriginId desc',
                'roleAssignmentScheduleId',
                'roleAssignmentScheduleId desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleInstance-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'assignmentType',
                'endDateTime',
                'memberType',
                'roleAssignmentOriginId',
                'roleAssignmentScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(z.object({ 'unifiedRoleAssignmentScheduleInstance-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleInstance-id': z.string(),
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceIdActivatedUsing:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleInstance-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'endDateTime',
                'memberType',
                'roleEligibilityScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequests: t.procedure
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
              'approvalId',
              'approvalId desc',
              'completedDateTime',
              'completedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'customData',
              'customData desc',
              'status',
              'status desc',
              'action',
              'action desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'isValidationOnly',
              'isValidationOnly desc',
              'justification',
              'justification desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'scheduleInfo',
              'scheduleInfo desc',
              'targetScheduleId',
              'targetScheduleId desc',
              'ticketInfo',
              'ticketInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'activatedUsing',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'activatedUsing',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignmentScheduleRequests: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'approvalId',
                'approvalId desc',
                'completedDateTime',
                'completedDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'customData',
                'customData desc',
                'status',
                'status desc',
                'action',
                'action desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'isValidationOnly',
                'isValidationOnly desc',
                'justification',
                'justification desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scheduleInfo',
                'scheduleInfo desc',
                'targetScheduleId',
                'targetScheduleId desc',
                'ticketInfo',
                'ticketInfo desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(z.object({ 'unifiedRoleAssignmentScheduleRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdActivatedUsing:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'displayName', 'type']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(z.object({ 'unifiedRoleAssignmentScheduleRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'inheritsPermissionsFrom']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'assignmentType',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedules: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'createdDateTime',
              'createdDateTime desc',
              'createdUsing',
              'createdUsing desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'status',
              'status desc',
              'assignmentType',
              'assignmentType desc',
              'memberType',
              'memberType desc',
              'scheduleInfo',
              'scheduleInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'assignmentType',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'activatedUsing',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignmentSchedules: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'assignmentType',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'appScopeId',
                'appScopeId desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdUsing',
                'createdUsing desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'status',
                'status desc',
                'assignmentType',
                'assignmentType desc',
                'memberType',
                'memberType desc',
                'scheduleInfo',
                'scheduleInfo desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentSchedule-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'assignmentType',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure.input(z.object({ 'unifiedRoleAssignmentSchedule-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentSchedule-id': z.string(),
          body: MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleIdActivatedUsing:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignmentSchedule-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignments: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'condition',
              'condition desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'condition',
              'directoryScopeId',
              'principalId',
              'roleDefinitionId',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleAssignments: t.procedure
    .input(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'condition',
              'directoryScopeId',
              'principalId',
              'roleDefinitionId',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(z.object({ 'unifiedRoleAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        body: MicrosoftGraphUnifiedRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName', 'type']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAppScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope:
    t.procedure.input(z.object({ 'unifiedRoleAssignment-id': z.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope:
    t.procedure
      .input(
        z.object({ 'unifiedRoleAssignment-id': z.string(), body: MicrosoftGraphAppScopeSchema }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignment-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdPrincipal: t.procedure
    .input(
      z.object({
        'unifiedRoleAssignment-id': z.string(),
        $select: z
          .array(z.enum(['id', 'deletedDateTime']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition:
    t.procedure
      .input(
        z.object({
          'unifiedRoleAssignment-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'inheritsPermissionsFrom']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitions: t.procedure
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
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'isBuiltIn',
              'isBuiltIn desc',
              'isEnabled',
              'isEnabled desc',
              'resourceScopes',
              'resourceScopes desc',
              'rolePermissions',
              'rolePermissions desc',
              'templateId',
              'templateId desc',
              'version',
              'version desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'isBuiltIn',
              'isEnabled',
              'resourceScopes',
              'rolePermissions',
              'templateId',
              'version',
              'inheritsPermissionsFrom',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'inheritsPermissionsFrom']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleDefinitions: t.procedure
    .input(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleDefinitionsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      z.object({
        'unifiedRoleDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'description',
              'displayName',
              'isBuiltIn',
              'isEnabled',
              'resourceScopes',
              'rolePermissions',
              'templateId',
              'version',
              'inheritsPermissionsFrom',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'inheritsPermissionsFrom']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(z.object({ 'unifiedRoleDefinition-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      z.object({
        'unifiedRoleDefinition-id': z.string(),
        body: MicrosoftGraphUnifiedRoleDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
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
                'description',
                'description desc',
                'displayName',
                'displayName desc',
                'isBuiltIn',
                'isBuiltIn desc',
                'isEnabled',
                'isEnabled desc',
                'resourceScopes',
                'resourceScopes desc',
                'rolePermissions',
                'rolePermissions desc',
                'templateId',
                'templateId desc',
                'version',
                'version desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'inheritsPermissionsFrom']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromCount:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          'unifiedRoleDefinition-id1': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'inheritsPermissionsFrom']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          'unifiedRoleDefinition-id1': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        z.object({
          'unifiedRoleDefinition-id': z.string(),
          'unifiedRoleDefinition-id1': z.string(),
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstances: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'endDateTime',
              'endDateTime desc',
              'memberType',
              'memberType desc',
              'roleEligibilityScheduleId',
              'roleEligibilityScheduleId desc',
              'startDateTime',
              'startDateTime desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'directoryScopeId',
              'principalId',
              'roleDefinitionId',
              'endDateTime',
              'memberType',
              'roleEligibilityScheduleId',
              'startDateTime',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleEligibilityScheduleInstances: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'endDateTime',
                'memberType',
                'roleEligibilityScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'endDateTime',
                'endDateTime desc',
                'memberType',
                'memberType desc',
                'roleEligibilityScheduleId',
                'roleEligibilityScheduleId desc',
                'startDateTime',
                'startDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleInstance-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'directoryScopeId',
                'principalId',
                'roleDefinitionId',
                'endDateTime',
                'memberType',
                'roleEligibilityScheduleId',
                'startDateTime',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(z.object({ 'unifiedRoleEligibilityScheduleInstance-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleInstance-id': z.string(),
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequests: t.procedure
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
              'approvalId',
              'approvalId desc',
              'completedDateTime',
              'completedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'customData',
              'customData desc',
              'status',
              'status desc',
              'action',
              'action desc',
              'appScopeId',
              'appScopeId desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'isValidationOnly',
              'isValidationOnly desc',
              'justification',
              'justification desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'scheduleInfo',
              'scheduleInfo desc',
              'targetScheduleId',
              'targetScheduleId desc',
              'ticketInfo',
              'ticketInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'approvalId',
              'completedDateTime',
              'createdBy',
              'createdDateTime',
              'customData',
              'status',
              'action',
              'appScopeId',
              'directoryScopeId',
              'isValidationOnly',
              'justification',
              'principalId',
              'roleDefinitionId',
              'scheduleInfo',
              'targetScheduleId',
              'ticketInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
              '*',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
              'targetSchedule',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleEligibilityScheduleRequests: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'approvalId',
                'approvalId desc',
                'completedDateTime',
                'completedDateTime desc',
                'createdBy',
                'createdBy desc',
                'createdDateTime',
                'createdDateTime desc',
                'customData',
                'customData desc',
                'status',
                'status desc',
                'action',
                'action desc',
                'appScopeId',
                'appScopeId desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'isValidationOnly',
                'isValidationOnly desc',
                'justification',
                'justification desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'scheduleInfo',
                'scheduleInfo desc',
                'targetScheduleId',
                'targetScheduleId desc',
                'ticketInfo',
                'ticketInfo desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'approvalId',
                'completedDateTime',
                'createdBy',
                'createdDateTime',
                'customData',
                'status',
                'action',
                'appScopeId',
                'directoryScopeId',
                'isValidationOnly',
                'justification',
                'principalId',
                'roleDefinitionId',
                'scheduleInfo',
                'targetScheduleId',
                'ticketInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(
              z.enum([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(z.object({ 'unifiedRoleEligibilityScheduleRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdAppScope:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'displayName', 'type']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(z.object({ 'unifiedRoleEligibilityScheduleRequest-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(z.enum(['id', 'deletedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'description',
                'displayName',
                'isBuiltIn',
                'isEnabled',
                'resourceScopes',
                'rolePermissions',
                'templateId',
                'version',
                'inheritsPermissionsFrom',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'inheritsPermissionsFrom']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilityScheduleRequest-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedules: t.procedure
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
              'appScopeId',
              'appScopeId desc',
              'createdDateTime',
              'createdDateTime desc',
              'createdUsing',
              'createdUsing desc',
              'directoryScopeId',
              'directoryScopeId desc',
              'modifiedDateTime',
              'modifiedDateTime desc',
              'principalId',
              'principalId desc',
              'roleDefinitionId',
              'roleDefinitionId desc',
              'status',
              'status desc',
              'memberType',
              'memberType desc',
              'scheduleInfo',
              'scheduleInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'appScopeId',
              'createdDateTime',
              'createdUsing',
              'directoryScopeId',
              'modifiedDateTime',
              'principalId',
              'roleDefinitionId',
              'status',
              'memberType',
              'scheduleInfo',
              'appScope',
              'directoryScope',
              'principal',
              'roleDefinition',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleManagementEntitlementManagementRoleEligibilitySchedules: t.procedure
    .input(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        z.object({
          on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'appScopeId',
                'appScopeId desc',
                'createdDateTime',
                'createdDateTime desc',
                'createdUsing',
                'createdUsing desc',
                'directoryScopeId',
                'directoryScopeId desc',
                'modifiedDateTime',
                'modifiedDateTime desc',
                'principalId',
                'principalId desc',
                'roleDefinitionId',
                'roleDefinitionId desc',
                'status',
                'status desc',
                'memberType',
                'memberType desc',
                'scheduleInfo',
                'scheduleInfo desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseCollectionPaginationCountResponseSchema,
          z.object({
            value: z
              .array(
                z.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
                  z.object({}).nullable(),
                ]),
              )
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilitySchedule-id': z.string(),
          $select: z
            .array(
              z.enum([
                'id',
                'appScopeId',
                'createdDateTime',
                'createdUsing',
                'directoryScopeId',
                'modifiedDateTime',
                'principalId',
                'roleDefinitionId',
                'status',
                'memberType',
                'scheduleInfo',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(z.object({ 'unifiedRoleEligibilitySchedule-id': z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(
        z.object({
          'unifiedRoleEligibilitySchedule-id': z.string(),
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
