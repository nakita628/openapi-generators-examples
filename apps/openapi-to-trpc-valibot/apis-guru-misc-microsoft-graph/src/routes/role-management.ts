import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['directory', 'entitlementManagement'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'directory', 'entitlementManagement'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleInstance-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(v.object({ 'unifiedRoleAssignmentScheduleInstance-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleInstance-id': v.string(),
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
        v.object({
          'unifiedRoleAssignmentScheduleInstance-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequests: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'activatedUsing',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'displayName', 'type'])),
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
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentSchedules: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignmentSchedule-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(v.object({ 'unifiedRoleAssignmentSchedule-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignmentSchedule-id': v.string(),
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
        v.object({
          'unifiedRoleAssignmentSchedule-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleAssignments: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        body: MicrosoftGraphUnifiedRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'type'])),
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
    .output(MicrosoftGraphAppScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(v.object({ 'unifiedRoleAssignment-id': v.string(), body: MicrosoftGraphAppScopeSchema }))
    .output(MicrosoftGraphAppScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdPrincipal: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitions: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(v.object({ 'unifiedRoleDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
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
        v.object({
          'unifiedRoleDefinition-id': v.string(),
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        v.object({
          'unifiedRoleDefinition-id': v.string(),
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
        v.object({
          'unifiedRoleDefinition-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        v.object({
          'unifiedRoleDefinition-id': v.string(),
          'unifiedRoleDefinition-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        v.object({
          'unifiedRoleDefinition-id': v.string(),
          'unifiedRoleDefinition-id1': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        v.object({
          'unifiedRoleDefinition-id': v.string(),
          'unifiedRoleDefinition-id1': v.string(),
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstances: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleInstance-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(v.object({ 'unifiedRoleEligibilityScheduleInstance-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleInstance-id': v.string(),
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequests: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'displayName', 'type'])),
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
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilitySchedules: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementDirectoryRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(
      v.object({
        'unifiedRoleEligibilitySchedule-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(v.object({ 'unifiedRoleEligibilitySchedule-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId: t.procedure
    .input(
      v.object({
        'unifiedRoleEligibilitySchedule-id': v.string(),
        body: MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagement: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleInstance-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(v.object({ 'unifiedRoleAssignmentScheduleInstance-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleInstance-id': v.string(),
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
        v.object({
          'unifiedRoleAssignmentScheduleInstance-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequests: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'activatedUsing',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'activatedUsing',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'displayName', 'type'])),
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
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedules: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'activatedUsing',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentSchedule-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'activatedUsing',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure.input(v.object({ 'unifiedRoleAssignmentSchedule-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignmentSchedule-id': v.string(),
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
        v.object({
          'unifiedRoleAssignmentSchedule-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignments: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        body: MicrosoftGraphUnifiedRoleAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphUnifiedRoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'displayName', 'type'])),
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
    .output(MicrosoftGraphAppScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope:
    t.procedure.input(v.object({ 'unifiedRoleAssignment-id': v.string() })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope:
    t.procedure
      .input(
        v.object({ 'unifiedRoleAssignment-id': v.string(), body: MicrosoftGraphAppScopeSchema }),
      )
      .output(MicrosoftGraphAppScopeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdPrincipal: t.procedure
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'deletedDateTime'])),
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
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition:
    t.procedure
      .input(
        v.object({
          'unifiedRoleAssignment-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitions: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(v.object({ 'unifiedRoleDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId: t.procedure
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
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
        v.object({
          'unifiedRoleDefinition-id': v.string(),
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom:
    t.procedure
      .input(
        v.object({
          'unifiedRoleDefinition-id': v.string(),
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
        v.object({
          'unifiedRoleDefinition-id': v.string(),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        v.object({
          'unifiedRoleDefinition-id': v.string(),
          'unifiedRoleDefinition-id1': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        v.object({
          'unifiedRoleDefinition-id': v.string(),
          'unifiedRoleDefinition-id1': v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1:
    t.procedure
      .input(
        v.object({
          'unifiedRoleDefinition-id': v.string(),
          'unifiedRoleDefinition-id1': v.string(),
          body: MicrosoftGraphUnifiedRoleDefinitionSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstances: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleInstance-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(v.object({ 'unifiedRoleEligibilityScheduleInstance-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleInstance-id': v.string(),
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequests: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(
              v.picklist([
                '*',
                'appScope',
                'directoryScope',
                'principal',
                'roleDefinition',
                'targetSchedule',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist([
                  '*',
                  'appScope',
                  'directoryScope',
                  'principal',
                  'roleDefinition',
                  'targetSchedule',
                ]),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'displayName', 'type'])),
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
      .output(MicrosoftGraphAppScopeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel:
    t.procedure
      .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(v.picklist(['id', 'deletedDateTime'])),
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
      .output(MicrosoftGraphDirectoryObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleDefinitionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilityScheduleRequest-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedules: t.procedure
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn:
    t.procedure
      .input(
        v.object({
          on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
          $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          $search: v.optional(v.string()),
          $filter: v.optional(v.string()),
          $count: v.optional(v.boolean()),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $orderby: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(
        v.intersect([
          BaseCollectionPaginationCountResponseSchema,
          v.partial(
            v.object({
              value: v.array(
                v.union([
                  MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
                  v.nullable(v.object({})),
                ]),
              ),
            }),
          ),
        ]),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilitySchedule-id': v.string(),
          $select: v.optional(
            v.pipe(
              v.array(
                v.picklist([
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
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
          $expand: v.optional(
            v.pipe(
              v.array(
                v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition']),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(v.object({ 'unifiedRoleEligibilitySchedule-id': v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId:
    t.procedure
      .input(
        v.object({
          'unifiedRoleEligibilitySchedule-id': v.string(),
          body: MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
        }),
      )
      .output(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
