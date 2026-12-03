import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphRbacApplicationSchema,
  MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
  MicrosoftGraphRoleManagementSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema,
  MicrosoftGraphUnifiedRoleAssignmentScheduleSchema,
  MicrosoftGraphUnifiedRoleAssignmentSchema,
  MicrosoftGraphUnifiedRoleDefinitionSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema,
  MicrosoftGraphUnifiedRoleEligibilityScheduleSchema,
} from '../components'

export const getRoleManagement = os
  .route({
    method: 'GET',
    path: '/roleManagement',
    tags: ['roleManagement.roleManagement'],
    summary: 'Get roleManagement',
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
          v.array(v.picklist(['directory', 'entitlementManagement'])),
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
          v.array(v.picklist(['*', 'directory', 'entitlementManagement'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagement = os
  .route({
    method: 'PATCH',
    path: '/roleManagement',
    tags: ['roleManagement.roleManagement'],
    summary: 'Update roleManagement',
  })
  .input(MicrosoftGraphRoleManagementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectory = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get directory from roleManagement',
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectory = os
  .route({
    method: 'DELETE',
    path: '/roleManagement/directory',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Delete navigation property directory for roleManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectory = os
  .route({
    method: 'PATCH',
    path: '/roleManagement/directory',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Update the navigation property directory in roleManagement',
  })
  .input(MicrosoftGraphRbacApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleInstances = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignmentScheduleInstances',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleAssignmentScheduleInstances',
    description:
      'Get the instances of active role assignments in your tenant. The active assignments include those made through assignments and activation requests, and directly through the role assignments API.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementDirectoryRoleAssignmentScheduleInstances = os
  .route({
    method: 'POST',
    path: '/roleManagement/directory/roleAssignmentScheduleInstances',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create new navigation property to roleAssignmentScheduleInstances for roleManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleInstancesCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignmentScheduleInstances/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/directory/roleAssignmentScheduleInstances/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleAssignmentScheduleInstances from roleManagement',
      description: 'Instances for active role assignments.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleInstance-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/directory/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleAssignmentScheduleInstances for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleInstance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/directory/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleAssignmentScheduleInstances in roleManagement',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleInstance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceIdActivatedUsing =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}/activatedUsing',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get activatedUsing from roleManagement',
      description:
        'If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it is null. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleInstance-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleRequests = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignmentScheduleRequests',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleAssignmentScheduleRequests',
    description:
      'Retrieve the requests for active role assignments to principals. The active assignments include those made through assignments and activation requests, and directly through the role assignments API. The role assignments can be permanently active with or without an expiry date, or temporarily active after user activation of eligible assignments.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementDirectoryRoleAssignmentScheduleRequests = os
  .route({
    method: 'POST',
    path: '/roleManagement/directory/roleAssignmentScheduleRequests',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create roleAssignmentScheduleRequests',
    description:
      'In PIM, carry out the following operations through the unifiedRoleAssignmentScheduleRequest object:\n+ Request active and persistent role assignments for a principal, with or without expiry dates.\n+ Activate, deactivate, extend, or renew an eligible role assignment for a principal. To call this API to update, renew, and extend assignments for yourself, you must have multi-factor authentication (MFA) enforced, and running the query in a session in which they were challenged for MFA. See Enable per-user Azure AD Multi-Factor Authentication to secure sign-in events.',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleRequestsCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignmentScheduleRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/directory/roleAssignmentScheduleRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleAssignmentScheduleRequests from roleManagement',
      description: 'Requests for active role assignments to principals through PIM.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleAssignmentScheduleRequests for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleAssignmentScheduleRequests in roleManagement',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdActivatedUsing =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/activatedUsing',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get activatedUsing from roleManagement',
      description:
        "If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it's null. Supports $expand.",
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/appScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get appScope from roleManagement',
      description:
        'Read-only property with details of the app-specific scope when the assignment is scoped to an app. Nullable. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'displayName', 'type'])),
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

export const getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/directoryScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get directoryScope from roleManagement',
      description:
        'The directory object that is the scope of the assignment. Read-only. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const postRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel =
  os
    .route({
      method: 'POST',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/microsoft.graph.cancel',
      tags: ['roleManagement.Actions'],
      summary: 'Invoke action cancel',
      description:
        'Immediately cancel a unifiedRoleAssignmentScheduleRequest object that is in a `Granted` status, and have the system automatically delete the canceled request after 30 days. After calling this action, the **status** of the canceled **unifiedRoleAssignmentScheduleRequest** changes to `Canceled`.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/principal',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get principal from roleManagement',
      description:
        "The principal that's getting a role assignment through the request. Supports $expand.",
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/roleDefinition',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleDefinition from roleManagement',
      description:
        'Detailed information for the unifiedRoleDefinition object that is referenced through the roleDefinitionId property. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/targetSchedule',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get targetSchedule from roleManagement',
      description:
        'The schedule for an eligible role assignment that is referenced through the targetScheduleId property. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentSchedules = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignmentSchedules',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleAssignmentSchedules',
    description: 'Get the schedules for active role assignment operations.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementDirectoryRoleAssignmentSchedules = os
  .route({
    method: 'POST',
    path: '/roleManagement/directory/roleAssignmentSchedules',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create new navigation property to roleAssignmentSchedules for roleManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentSchedulesCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignmentSchedules/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/directory/roleAssignmentSchedules/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get roleAssignmentSchedules from roleManagement',
    description: 'Schedules for active role assignment operations.',
  })
  .input(
    v.object({
      'unifiedRoleAssignmentSchedule-id': v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/directory/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleAssignmentSchedules for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleAssignmentSchedule-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId = os
  .route({
    method: 'PATCH',
    path: '/roleManagement/directory/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Update the navigation property roleAssignmentSchedules in roleManagement',
  })
  .input(v.object({ 'unifiedRoleAssignmentSchedule-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleIdActivatedUsing =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}/activatedUsing',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get activatedUsing from roleManagement',
      description:
        'If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it is null. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentSchedule-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignments = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignments',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List unifiedRoleAssignments',
    description:
      'Get a list of unifiedRoleAssignment objects for the RBAC provider. The following RBAC providers are currently supported:\n- directory (Azure AD)\n- entitlement management (Azure AD)',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementDirectoryRoleAssignments = os
  .route({
    method: 'POST',
    path: '/roleManagement/directory/roleAssignments',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create unifiedRoleAssignment',
    description: 'Create a new unifiedRoleAssignment object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get roleAssignments from roleManagement',
    description: 'Resource to grant access to users or groups.',
  })
  .input(
    v.object({
      'unifiedRoleAssignment-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Delete navigation property roleAssignments for roleManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Update the navigation property roleAssignments in roleManagement',
  })
  .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/appScope',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get appScope from roleManagement',
    description:
      'Read-only property with details of the app specific scope when the assignment scope is app specific. Containment entity. Supports $expand.',
  })
  .input(
    v.object({
      'unifiedRoleAssignment-id': v.string(),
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
          v.array(v.picklist(['id', 'displayName', 'type'])),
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

export const deleteRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope = os
  .route({
    method: 'DELETE',
    path: '/roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/appScope',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Delete navigation property appScope for roleManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdAppScope = os
  .route({
    method: 'PATCH',
    path: '/roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/appScope',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Update the navigation property appScope in roleManagement',
  })
  .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/directoryScope',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get directoryScope from roleManagement',
    description:
      'The directory object that is the scope of the assignment. Read-only. Supports $expand.',
  })
  .input(
    v.object({
      'unifiedRoleAssignment-id': v.string(),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdPrincipal = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/principal',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get principal from roleManagement',
    description: 'Referencing the assigned principal. Read-only. Supports $expand.',
  })
  .input(
    v.object({
      'unifiedRoleAssignment-id': v.string(),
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
          v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getRoleManagementDirectoryRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/roleDefinition',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get roleDefinition from roleManagement',
    description:
      'The roleDefinition the assignment is for.  Supports $expand. roleDefinition.Id will be auto expanded.',
  })
  .input(
    v.object({
      'unifiedRoleAssignment-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleDefinitions = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleDefinitions',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleDefinitions',
    description:
      'Get a list of unifiedRoleDefinition objects for the provider. The following RBAC providers are currently supported:\n- directory (Azure AD)\n- entitlement management (Azure AD)',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementDirectoryRoleDefinitions = os
  .route({
    method: 'POST',
    path: '/roleManagement/directory/roleDefinitions',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create roleDefinitions',
    description:
      'Create a new custom unifiedRoleDefinition object. This feature requires an Azure AD Premium P1 or P2 license.',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleDefinitionsCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleDefinitions/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get roleDefinitions from roleManagement',
    description:
      'Resource representing the roles allowed by RBAC providers and the permissions assigned to the roles.',
  })
  .input(
    v.object({
      'unifiedRoleDefinition-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Delete navigation property roleDefinitions for roleManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'unifiedRoleDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Update the navigation property roleDefinitions in roleManagement',
  })
  .input(v.object({ 'unifiedRoleDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get inheritsPermissionsFrom from roleManagement',
      description:
        'Read-only collection of role definitions that the given role definition inherits from. Only Azure AD built-in roles (isBuiltIn is true) support this attribute. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom =
  os
    .route({
      method: 'POST',
      path: '/roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Create new navigation property to inheritsPermissionsFrom for roleManagement',
      successStatus: 201,
    })
    .input(v.object({ 'unifiedRoleDefinition-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromCount =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1 =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get inheritsPermissionsFrom from roleManagement',
      description:
        'Read-only collection of role definitions that the given role definition inherits from. Only Azure AD built-in roles (isBuiltIn is true) support this attribute. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
        'unifiedRoleDefinition-id1': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1 =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property inheritsPermissionsFrom for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ 'unifiedRoleDefinition-id': v.string(), 'unifiedRoleDefinition-id1': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1 =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property inheritsPermissionsFrom in roleManagement',
    })
    .input(
      v.object({ 'unifiedRoleDefinition-id': v.string(), 'unifiedRoleDefinition-id1': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleInstances = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleEligibilityScheduleInstances',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleEligibilityScheduleInstances',
    description: 'Get the instances of role eligibilities.',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementDirectoryRoleEligibilityScheduleInstances = os
  .route({
    method: 'POST',
    path: '/roleManagement/directory/roleEligibilityScheduleInstances',
    tags: ['roleManagement.rbacApplication'],
    summary:
      'Create new navigation property to roleEligibilityScheduleInstances for roleManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleInstancesCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleEligibilityScheduleInstances/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/directory/roleEligibilityScheduleInstances/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleEligibilityScheduleInstances from roleManagement',
      description: 'Instances for role eligibility requests.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleInstance-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/directory/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleEligibilityScheduleInstances for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleInstance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/directory/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleEligibilityScheduleInstances in roleManagement',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleInstance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleRequests = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleEligibilityScheduleRequests',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleEligibilityScheduleRequests',
    description:
      'In PIM, retrieve the requests for role eligibilities for principals made through the unifiedRoleEligibilityScheduleRequest object.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementDirectoryRoleEligibilityScheduleRequests = os
  .route({
    method: 'POST',
    path: '/roleManagement/directory/roleEligibilityScheduleRequests',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create roleEligibilityScheduleRequest',
    description:
      'In PIM, request for a role eligibility for a principal through the unifiedRoleEligibilityScheduleRequest object. This operation allows both admins and eligible users to add, revoke, or extend eligible assignments.',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleRequestsCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleEligibilityScheduleRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/directory/roleEligibilityScheduleRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleEligibilityScheduleRequests from roleManagement',
      description: 'Requests for role eligibilities for principals through PIM.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleEligibilityScheduleRequests for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleEligibilityScheduleRequests in roleManagement',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdAppScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/appScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get appScope from roleManagement',
      description:
        'Read-only property with details of the app-specific scope when the role eligibility is scoped to an app. Nullable. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'displayName', 'type'])),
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

export const getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/directoryScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get directoryScope from roleManagement',
      description:
        'The directory object that is the scope of the role eligibility. Read-only. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const postRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel =
  os
    .route({
      method: 'POST',
      path: '/roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/microsoft.graph.cancel',
      tags: ['roleManagement.Actions'],
      summary: 'Invoke action cancel',
      description:
        'Immediately cancel a unifiedRoleEligibilityScheduleRequest object whose status is `Granted` and have the system automatically delete the cancelled request after 30 days. After calling this action, the **status** of the cancelled **unifiedRoleEligibilityScheduleRequest** changes to `Revoked`.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/principal',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get principal from roleManagement',
      description:
        "The principal that's getting a role eligibility through the request. Supports $expand.",
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/roleDefinition',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleDefinition from roleManagement',
      description:
        'Detailed information for the unifiedRoleDefinition object that is referenced through the roleDefinitionId property. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/targetSchedule',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get targetSchedule from roleManagement',
      description:
        'The schedule for a role eligibility that is referenced through the targetScheduleId property. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilitySchedules = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleEligibilitySchedules',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleEligibilitySchedules',
    description:
      'Get the unifiedRoleEligibilitySchedule resources from the roleEligibilitySchedules navigation property.',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementDirectoryRoleEligibilitySchedules = os
  .route({
    method: 'POST',
    path: '/roleManagement/directory/roleEligibilitySchedules',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create new navigation property to roleEligibilitySchedules for roleManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilitySchedulesCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleEligibilitySchedules/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/directory/roleEligibilitySchedules/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId = os
  .route({
    method: 'GET',
    path: '/roleManagement/directory/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get roleEligibilitySchedules from roleManagement',
    description: 'Schedules for role eligibility operations.',
  })
  .input(
    v.object({
      'unifiedRoleEligibilitySchedule-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/directory/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleEligibilitySchedules for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleEligibilitySchedule-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementDirectoryRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/directory/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleEligibilitySchedules in roleManagement',
    })
    .input(v.object({ 'unifiedRoleEligibilitySchedule-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagement = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get entitlementManagement from roleManagement',
    description: 'Container for roles and assignments for entitlement management resources.',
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
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagement = os
  .route({
    method: 'DELETE',
    path: '/roleManagement/entitlementManagement',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Delete navigation property entitlementManagement for roleManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagement = os
  .route({
    method: 'PATCH',
    path: '/roleManagement/entitlementManagement',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Update the navigation property entitlementManagement in roleManagement',
  })
  .input(MicrosoftGraphRbacApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleInstances = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleAssignmentScheduleInstances',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleAssignmentScheduleInstances',
    description:
      'Get the instances of active role assignments in your tenant. The active assignments include those made through assignments and activation requests, and directly through the role assignments API.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementEntitlementManagementRoleAssignmentScheduleInstances = os
  .route({
    method: 'POST',
    path: '/roleManagement/entitlementManagement/roleAssignmentScheduleInstances',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create new navigation property to roleAssignmentScheduleInstances for roleManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleAssignmentScheduleInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleAssignmentScheduleInstanceFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleAssignmentScheduleInstances from roleManagement',
      description: 'Instances for active role assignments.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleInstance-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleAssignmentScheduleInstances for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleInstance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleAssignmentScheduleInstances in roleManagement',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleInstance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleInstancesUnifiedRoleAssignmentScheduleInstanceIdActivatedUsing =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}/activatedUsing',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get activatedUsing from roleManagement',
      description:
        'If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it is null. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleInstance-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequests = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleAssignmentScheduleRequests',
    description:
      'Retrieve the requests for active role assignments to principals. The active assignments include those made through assignments and activation requests, and directly through the role assignments API. The role assignments can be permanently active with or without an expiry date, or temporarily active after user activation of eligible assignments.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementEntitlementManagementRoleAssignmentScheduleRequests = os
  .route({
    method: 'POST',
    path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create roleAssignmentScheduleRequests',
    description:
      'In PIM, carry out the following operations through the unifiedRoleAssignmentScheduleRequest object:\n+ Request active and persistent role assignments for a principal, with or without expiry dates.\n+ Activate, deactivate, extend, or renew an eligible role assignment for a principal. To call this API to update, renew, and extend assignments for yourself, you must have multi-factor authentication (MFA) enforced, and running the query in a session in which they were challenged for MFA. See Enable per-user Azure AD Multi-Factor Authentication to secure sign-in events.',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleAssignmentScheduleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleAssignmentScheduleRequestFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleAssignmentScheduleRequests from roleManagement',
      description: 'Requests for active role assignments to principals through PIM.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleAssignmentScheduleRequests for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleAssignmentScheduleRequests in roleManagement',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdActivatedUsing =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/activatedUsing',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get activatedUsing from roleManagement',
      description:
        "If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it's null. Supports $expand.",
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdAppScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/appScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get appScope from roleManagement',
      description:
        'Read-only property with details of the app-specific scope when the assignment is scoped to an app. Nullable. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'displayName', 'type'])),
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

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdDirectoryScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/directoryScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get directoryScope from roleManagement',
      description:
        'The directory object that is the scope of the assignment. Read-only. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const postRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdMicrosoftGraphCancel =
  os
    .route({
      method: 'POST',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/microsoft.graph.cancel',
      tags: ['roleManagement.Actions'],
      summary: 'Invoke action cancel',
      description:
        'Immediately cancel a unifiedRoleAssignmentScheduleRequest object that is in a `Granted` status, and have the system automatically delete the canceled request after 30 days. After calling this action, the **status** of the canceled **unifiedRoleAssignmentScheduleRequest** changes to `Canceled`.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleAssignmentScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdPrincipal =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/principal',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get principal from roleManagement',
      description:
        "The principal that's getting a role assignment through the request. Supports $expand.",
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdRoleDefinition =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/roleDefinition',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleDefinition from roleManagement',
      description:
        'Detailed information for the unifiedRoleDefinition object that is referenced through the roleDefinitionId property. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentScheduleRequestsUnifiedRoleAssignmentScheduleRequestIdTargetSchedule =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/targetSchedule',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get targetSchedule from roleManagement',
      description:
        'The schedule for an eligible role assignment that is referenced through the targetScheduleId property. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentScheduleRequest-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentSchedules = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleAssignmentSchedules',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleAssignmentSchedules',
    description: 'Get the schedules for active role assignment operations.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementEntitlementManagementRoleAssignmentSchedules = os
  .route({
    method: 'POST',
    path: '/roleManagement/entitlementManagement/roleAssignmentSchedules',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create new navigation property to roleAssignmentSchedules for roleManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleAssignmentScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentSchedulesCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleAssignmentSchedules/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentSchedulesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/entitlementManagement/roleAssignmentSchedules/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleAssignmentScheduleFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleAssignmentSchedules from roleManagement',
      description: 'Schedules for active role assignment operations.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentSchedule-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/entitlementManagement/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleAssignmentSchedules for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleAssignmentSchedule-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/entitlementManagement/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleAssignmentSchedules in roleManagement',
    })
    .input(v.object({ 'unifiedRoleAssignmentSchedule-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentSchedulesUnifiedRoleAssignmentScheduleIdActivatedUsing =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}/activatedUsing',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get activatedUsing from roleManagement',
      description:
        'If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it is null. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignmentSchedule-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignments = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleAssignments',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List unifiedRoleAssignments',
    description:
      'Get a list of unifiedRoleAssignment objects for the RBAC provider. The following RBAC providers are currently supported:\n- directory (Azure AD)\n- entitlement management (Azure AD)',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementEntitlementManagementRoleAssignments = os
  .route({
    method: 'POST',
    path: '/roleManagement/entitlementManagement/roleAssignments',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create unifiedRoleAssignment',
    description: 'Create a new unifiedRoleAssignment object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleAssignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get roleAssignments from roleManagement',
    description: 'Resource to grant access to users or groups.',
  })
  .input(
    v.object({
      'unifiedRoleAssignment-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Delete navigation property roleAssignments for roleManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Update the navigation property roleAssignments in roleManagement',
  })
  .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/appScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get appScope from roleManagement',
      description:
        'Read-only property with details of the app specific scope when the assignment scope is app specific. Containment entity. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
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
            v.array(v.picklist(['id', 'displayName', 'type'])),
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

export const deleteRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/appScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property appScope for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdAppScope =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/appScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property appScope in roleManagement',
    })
    .input(v.object({ 'unifiedRoleAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdDirectoryScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/directoryScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get directoryScope from roleManagement',
      description:
        'The directory object that is the scope of the assignment. Read-only. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdPrincipal =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/principal',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get principal from roleManagement',
      description: 'Referencing the assigned principal. Read-only. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getRoleManagementEntitlementManagementRoleAssignmentsUnifiedRoleAssignmentIdRoleDefinition =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/roleDefinition',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleDefinition from roleManagement',
      description:
        'The roleDefinition the assignment is for.  Supports $expand. roleDefinition.Id will be auto expanded.',
    })
    .input(
      v.object({
        'unifiedRoleAssignment-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleDefinitions = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleDefinitions',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleDefinitions',
    description:
      'Get a list of unifiedRoleDefinition objects for the provider. The following RBAC providers are currently supported:\n- directory (Azure AD)\n- entitlement management (Azure AD)',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementEntitlementManagementRoleDefinitions = os
  .route({
    method: 'POST',
    path: '/roleManagement/entitlementManagement/roleDefinitions',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create roleDefinitions',
    description:
      'Create a new custom unifiedRoleDefinition object. This feature requires an Azure AD Premium P1 or P2 license.',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleDefinitionsCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleDefinitions/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Get roleDefinitions from roleManagement',
    description:
      'Resource representing the roles allowed by RBAC providers and the permissions assigned to the roles.',
  })
  .input(
    v.object({
      'unifiedRoleDefinition-id': v.string(),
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Delete navigation property roleDefinitions for roleManagement',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'unifiedRoleDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Update the navigation property roleDefinitions in roleManagement',
  })
  .input(v.object({ 'unifiedRoleDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get inheritsPermissionsFrom from roleManagement',
      description:
        'Read-only collection of role definitions that the given role definition inherits from. Only Azure AD built-in roles (isBuiltIn is true) support this attribute. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFrom =
  os
    .route({
      method: 'POST',
      path: '/roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Create new navigation property to inheritsPermissionsFrom for roleManagement',
      successStatus: 201,
    })
    .input(v.object({ 'unifiedRoleDefinition-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromCount =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1 =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get inheritsPermissionsFrom from roleManagement',
      description:
        'Read-only collection of role definitions that the given role definition inherits from. Only Azure AD built-in roles (isBuiltIn is true) support this attribute. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleDefinition-id': v.string(),
        'unifiedRoleDefinition-id1': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1 =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property inheritsPermissionsFrom for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ 'unifiedRoleDefinition-id': v.string(), 'unifiedRoleDefinition-id1': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleDefinitionsUnifiedRoleDefinitionIdInheritsPermissionsFromUnifiedRoleDefinitionId1 =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property inheritsPermissionsFrom in roleManagement',
    })
    .input(
      v.object({ 'unifiedRoleDefinition-id': v.string(), 'unifiedRoleDefinition-id1': v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleInstances = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleEligibilityScheduleInstances',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleEligibilityScheduleInstances',
    description: 'Get the instances of role eligibilities.',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementEntitlementManagementRoleEligibilityScheduleInstances = os
  .route({
    method: 'POST',
    path: '/roleManagement/entitlementManagement/roleEligibilityScheduleInstances',
    tags: ['roleManagement.rbacApplication'],
    summary:
      'Create new navigation property to roleEligibilityScheduleInstances for roleManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleEligibilityScheduleInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleEligibilityScheduleInstances/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/entitlementManagement/roleEligibilityScheduleInstances/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleEligibilityScheduleInstanceFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleEligibilityScheduleInstances from roleManagement',
      description: 'Instances for role eligibility requests.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleInstance-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleEligibilityScheduleInstances for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleInstance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleEligibilityScheduleInstancesUnifiedRoleEligibilityScheduleInstanceId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleEligibilityScheduleInstances in roleManagement',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleInstance-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleRequests = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleEligibilityScheduleRequests',
    description:
      'In PIM, retrieve the requests for role eligibilities for principals made through the unifiedRoleEligibilityScheduleRequest object.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementEntitlementManagementRoleEligibilityScheduleRequests = os
  .route({
    method: 'POST',
    path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create roleEligibilityScheduleRequest',
    description:
      'In PIM, request for a role eligibility for a principal through the unifiedRoleEligibilityScheduleRequest object. This operation allows both admins and eligible users to add, revoke, or extend eligible assignments.',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleEligibilityScheduleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleEligibilityScheduleRequestFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleEligibilityScheduleRequests from roleManagement',
      description: 'Requests for role eligibilities for principals through PIM.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleEligibilityScheduleRequests for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleEligibilityScheduleRequests in roleManagement',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdAppScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/appScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get appScope from roleManagement',
      description:
        'Read-only property with details of the app-specific scope when the role eligibility is scoped to an app. Nullable. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'displayName', 'type'])),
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

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdDirectoryScope =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/directoryScope',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get directoryScope from roleManagement',
      description:
        'The directory object that is the scope of the role eligibility. Read-only. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const postRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdMicrosoftGraphCancel =
  os
    .route({
      method: 'POST',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/microsoft.graph.cancel',
      tags: ['roleManagement.Actions'],
      summary: 'Invoke action cancel',
      description:
        'Immediately cancel a unifiedRoleEligibilityScheduleRequest object whose status is `Granted` and have the system automatically delete the cancelled request after 30 days. After calling this action, the **status** of the cancelled **unifiedRoleEligibilityScheduleRequest** changes to `Revoked`.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleEligibilityScheduleRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdPrincipal =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/principal',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get principal from roleManagement',
      description:
        "The principal that's getting a role eligibility through the request. Supports $expand.",
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.array(v.picklist(['id', 'deletedDateTime'])),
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

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdRoleDefinition =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/roleDefinition',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleDefinition from roleManagement',
      description:
        'Detailed information for the unifiedRoleDefinition object that is referenced through the roleDefinitionId property. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'inheritsPermissionsFrom'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilityScheduleRequestsUnifiedRoleEligibilityScheduleRequestIdTargetSchedule =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/targetSchedule',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get targetSchedule from roleManagement',
      description:
        'The schedule for a role eligibility that is referenced through the targetScheduleId property. Supports $expand.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilityScheduleRequest-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilitySchedules = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleEligibilitySchedules',
    tags: ['roleManagement.rbacApplication'],
    summary: 'List roleEligibilitySchedules',
    description:
      'Get the unifiedRoleEligibilitySchedule resources from the roleEligibilitySchedules navigation property.',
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
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleManagementEntitlementManagementRoleEligibilitySchedules = os
  .route({
    method: 'POST',
    path: '/roleManagement/entitlementManagement/roleEligibilitySchedules',
    tags: ['roleManagement.rbacApplication'],
    summary: 'Create new navigation property to roleEligibilitySchedules for roleManagement',
    successStatus: 201,
  })
  .input(MicrosoftGraphUnifiedRoleEligibilityScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilitySchedulesCount = os
  .route({
    method: 'GET',
    path: '/roleManagement/entitlementManagement/roleEligibilitySchedules/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilitySchedulesMicrosoftGraphFilterByCurrentUserOnOn =
  os
    .route({
      method: 'GET',
      path: "/roleManagement/entitlementManagement/roleEligibilitySchedules/microsoft.graph.filterByCurrentUser(on='{on}')",
      tags: ['roleManagement.Functions'],
      summary: 'Invoke function filterByCurrentUser',
    })
    .input(
      v.object({
        on: MicrosoftGraphRoleEligibilityScheduleFilterByCurrentUserOptionsSchema,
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId =
  os
    .route({
      method: 'GET',
      path: '/roleManagement/entitlementManagement/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Get roleEligibilitySchedules from roleManagement',
      description: 'Schedules for role eligibility operations.',
    })
    .input(
      v.object({
        'unifiedRoleEligibilitySchedule-id': v.string(),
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
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'appScope', 'directoryScope', 'principal', 'roleDefinition'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId =
  os
    .route({
      method: 'DELETE',
      path: '/roleManagement/entitlementManagement/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Delete navigation property roleEligibilitySchedules for roleManagement',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'unifiedRoleEligibilitySchedule-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoleManagementEntitlementManagementRoleEligibilitySchedulesUnifiedRoleEligibilityScheduleId =
  os
    .route({
      method: 'PATCH',
      path: '/roleManagement/entitlementManagement/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}',
      tags: ['roleManagement.rbacApplication'],
      summary: 'Update the navigation property roleEligibilitySchedules in roleManagement',
    })
    .input(v.object({ 'unifiedRoleEligibilitySchedule-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
