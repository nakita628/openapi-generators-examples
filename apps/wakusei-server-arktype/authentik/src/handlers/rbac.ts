import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CustomPermissionRequestSchema,
  CustomPermissionSchema,
  EndpointSchema,
  InitialPermissionsRequestSchema,
  InitialPermissionsSchema,
  ModelEnumSchema,
  PaginatedCustomPermissionListSchema,
  PaginatedExtraRoleObjectPermissionListSchema,
  PaginatedInitialPermissionsListSchema,
  PaginatedPermissionCheckListSchema,
  PaginatedPermissionListSchema,
  PaginatedRoleAssignedObjectPermissionListSchema,
  PaginatedRoleListSchema,
  PermissionAssignResultSchema,
  PermissionCheckRequestSchema,
  PermissionCheckSchema,
  PermissionSchema,
  RoleRequestSchema,
  RoleSchema,
  UsedBySchema,
} from '../components'

export const getRbacCustomPermissions = os
  .route({
    method: 'GET',
    path: '/rbac/custom_permissions/',
    tags: ['rbac'],
    description: 'Custom permissions',
  })
  .input(
    type({
      'codename?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedCustomPermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRbacCustomPermissions = os
  .route({
    method: 'POST',
    path: '/rbac/custom_permissions/',
    tags: ['rbac'],
    description: 'Custom permissions',
    successStatus: 201,
  })
  .input(CustomPermissionRequestSchema)
  .output(CustomPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacCustomPermissionsId = os
  .route({
    method: 'GET',
    path: '/rbac/custom_permissions/{id}/',
    tags: ['rbac'],
    description: 'Custom permissions',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CustomPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRbacCustomPermissionsId = os
  .route({
    method: 'PUT',
    path: '/rbac/custom_permissions/{id}/',
    tags: ['rbac'],
    description: 'Custom permissions',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      codename: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      model: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(CustomPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRbacCustomPermissionsId = os
  .route({
    method: 'DELETE',
    path: '/rbac/custom_permissions/{id}/',
    tags: ['rbac'],
    description: 'Custom permissions',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRbacCustomPermissionsId = os
  .route({
    method: 'PATCH',
    path: '/rbac/custom_permissions/{id}/',
    tags: ['rbac'],
    description: 'Custom permissions',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'codename?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'model?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(CustomPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacEndpoints = os
  .route({ method: 'GET', path: '/rbac/endpoints/', tags: ['rbac'] })
  .output(type(EndpointSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacInitialPermissions = os
  .route({
    method: 'GET',
    path: '/rbac/initial_permissions/',
    tags: ['rbac'],
    description: 'InitialPermissions viewset',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedInitialPermissionsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRbacInitialPermissions = os
  .route({
    method: 'POST',
    path: '/rbac/initial_permissions/',
    tags: ['rbac'],
    description: 'InitialPermissions viewset',
    successStatus: 201,
  })
  .input(InitialPermissionsRequestSchema)
  .output(InitialPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacInitialPermissionsId = os
  .route({
    method: 'GET',
    path: '/rbac/initial_permissions/{id}/',
    tags: ['rbac'],
    description: 'InitialPermissions viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(InitialPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRbacInitialPermissionsId = os
  .route({
    method: 'PUT',
    path: '/rbac/initial_permissions/{id}/',
    tags: ['rbac'],
    description: 'InitialPermissions viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      role: type('string.uuid'),
      'permissions?': type('number.integer[]'),
    }),
  )
  .output(InitialPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRbacInitialPermissionsId = os
  .route({
    method: 'DELETE',
    path: '/rbac/initial_permissions/{id}/',
    tags: ['rbac'],
    description: 'InitialPermissions viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRbacInitialPermissionsId = os
  .route({
    method: 'PATCH',
    path: '/rbac/initial_permissions/{id}/',
    tags: ['rbac'],
    description: 'InitialPermissions viewset',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      'role?': type('string.uuid'),
      'permissions?': type('number.integer[]'),
    }),
  )
  .output(InitialPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacInitialPermissionsIdUsedBy = os
  .route({
    method: 'GET',
    path: '/rbac/initial_permissions/{id}/used_by/',
    tags: ['rbac'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacPermissionChecks = os
  .route({
    method: 'GET',
    path: '/rbac/permission_checks/',
    tags: ['rbac'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedPermissionCheckListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRbacPermissionChecks = os
  .route({
    method: 'POST',
    path: '/rbac/permission_checks/',
    tags: ['rbac'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(PermissionCheckRequestSchema)
  .output(PermissionCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacPermissionChecksCheckUuid = os
  .route({
    method: 'GET',
    path: '/rbac/permission_checks/{check_uuid}/',
    tags: ['rbac'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(type({ check_uuid: type('string.uuid') }))
  .output(PermissionCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRbacPermissionChecksCheckUuid = os
  .route({
    method: 'PUT',
    path: '/rbac/permission_checks/{check_uuid}/',
    tags: ['rbac'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    type({
      check_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      expression: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      endpoints: type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
    }),
  )
  .output(PermissionCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRbacPermissionChecksCheckUuid = os
  .route({
    method: 'DELETE',
    path: '/rbac/permission_checks/{check_uuid}/',
    tags: ['rbac'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ check_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRbacPermissionChecksCheckUuid = os
  .route({
    method: 'PATCH',
    path: '/rbac/permission_checks/{check_uuid}/',
    tags: ['rbac'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    type({
      check_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expression?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'endpoints?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
    }),
  )
  .output(PermissionCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacPermissionChecksCheckUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/rbac/permission_checks/{check_uuid}/used_by/',
    tags: ['rbac'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ check_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacPermissions = os
  .route({
    method: 'GET',
    path: '/rbac/permissions/',
    tags: ['rbac'],
    description: 'Read-only list of all permissions, filterable by model and app',
  })
  .input(
    type({
      'codename?': type('string'),
      'content_type__app_label?': type('string'),
      'content_type__model?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'role?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(PaginatedPermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacPermissionsId = os
  .route({
    method: 'GET',
    path: '/rbac/permissions/{id}/',
    tags: ['rbac'],
    description: 'Read-only list of all permissions, filterable by model and app',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacPermissionsAssignedByRoles = os
  .route({
    method: 'GET',
    path: '/rbac/permissions/assigned_by_roles/',
    tags: ['rbac'],
    description: 'Get assigned object permissions for a single object',
  })
  .input(
    type({
      model: type('string'),
      'object_pk?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedRoleAssignedObjectPermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRbacPermissionsAssignedByRolesUuidAssign = os
  .route({
    method: 'POST',
    path: '/rbac/permissions/assigned_by_roles/{uuid}/assign/',
    tags: ['rbac'],
    description:
      'Assign permission(s) to role. When `object_pk` is set, the permissions\nare only assigned to the specific object, otherwise they are assigned globally.',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      permissions: type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'model?': ModelEnumSchema,
      'object_pk?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(type(PermissionAssignResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRbacPermissionsAssignedByRolesUuidUnassign = os
  .route({
    method: 'PATCH',
    path: '/rbac/permissions/assigned_by_roles/{uuid}/unassign/',
    tags: ['rbac'],
    description:
      'Unassign permission(s) to role. When `object_pk` is set, the permissions\nare only assigned to the specific object, otherwise they are assigned globally.',
    successStatus: 204,
    successDescription: 'Successfully unassigned',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      'permissions?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'model?': ModelEnumSchema,
      'object_pk?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacPermissionsRoles = os
  .route({
    method: 'GET',
    path: '/rbac/permissions/roles/',
    tags: ['rbac'],
    description: "Get a role's assigned object permissions",
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'uuid?': type('string.uuid'),
    }),
  )
  .output(PaginatedExtraRoleObjectPermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacRoles = os
  .route({ method: 'GET', path: '/rbac/roles/', tags: ['rbac'], description: 'Role viewset' })
  .input(
    type({
      'groups?': type('string.uuid'),
      'inherited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'managed?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'managed__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'users?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PaginatedRoleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRbacRoles = os
  .route({
    method: 'POST',
    path: '/rbac/roles/',
    tags: ['rbac'],
    description: 'Role viewset',
    successStatus: 201,
  })
  .input(RoleRequestSchema)
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacRolesUuid = os
  .route({
    method: 'GET',
    path: '/rbac/roles/{uuid}/',
    tags: ['rbac'],
    description: 'Role viewset',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRbacRolesUuid = os
  .route({
    method: 'PUT',
    path: '/rbac/roles/{uuid}/',
    tags: ['rbac'],
    description: 'Role viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRbacRolesUuid = os
  .route({
    method: 'DELETE',
    path: '/rbac/roles/{uuid}/',
    tags: ['rbac'],
    description: 'Role viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRbacRolesUuid = os
  .route({
    method: 'PATCH',
    path: '/rbac/roles/{uuid}/',
    tags: ['rbac'],
    description: 'Role viewset',
  })
  .input(
    type({
      uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRbacRolesUuidAddUser = os
  .route({
    method: 'POST',
    path: '/rbac/roles/{uuid}/add_user/',
    tags: ['rbac'],
    description: 'Add user to role',
    successStatus: 204,
    successDescription: 'User added',
  })
  .input(type({ uuid: type('string.uuid'), pk: type('number.integer') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRbacRolesUuidRemoveUser = os
  .route({
    method: 'POST',
    path: '/rbac/roles/{uuid}/remove_user/',
    tags: ['rbac'],
    description: 'Remove user from role',
    successStatus: 204,
    successDescription: 'User removed',
  })
  .input(type({ uuid: type('string.uuid'), pk: type('number.integer') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacRolesUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/rbac/roles/{uuid}/used_by/',
    tags: ['rbac'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
