import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      codename: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      codename: z.string().min(1).max(100),
      name: z.string().min(1).max(255),
      model: z.string().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      codename: z.string().min(1).max(100).exactOptional(),
      name: z.string().min(1).max(255).exactOptional(),
      model: z.string().min(1).exactOptional(),
    }),
  )
  .output(CustomPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacEndpoints = os
  .route({ method: 'GET', path: '/rbac/endpoints/', tags: ['rbac'] })
  .output(z.array(EndpointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacInitialPermissions = os
  .route({
    method: 'GET',
    path: '/rbac/initial_permissions/',
    tags: ['rbac'],
    description: 'InitialPermissions viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).max(150),
      role: z.uuid(),
      permissions: z.array(z.int()).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().min(1).max(150).exactOptional(),
      role: z.uuid().exactOptional(),
      permissions: z.array(z.int()).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(UsedBySchema))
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
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ check_uuid: z.uuid() }))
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
    z.object({
      check_uuid: z.uuid(),
      name: z.string().min(1),
      expression: z.string().min(1),
      endpoints: z.array(z.string().min(1)),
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
  .input(z.object({ check_uuid: z.uuid() }))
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
    z.object({
      check_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      expression: z.string().min(1).exactOptional(),
      endpoints: z.array(z.string().min(1)).exactOptional(),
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
  .input(z.object({ check_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacPermissions = os
  .route({
    method: 'GET',
    path: '/rbac/permissions/',
    tags: ['rbac'],
    description: 'Read-only list of all permissions, filterable by model and app',
  })
  .input(
    z.object({
      codename: z.string().exactOptional(),
      content_type__app_label: z.string().exactOptional(),
      content_type__model: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      role: z.string().exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      model: z.string(),
      object_pk: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
    z.object({
      uuid: z.uuid(),
      permissions: z.array(z.string().min(1)),
      model: ModelEnumSchema.exactOptional(),
      object_pk: z.string().min(1).exactOptional(),
    }),
  )
  .output(z.array(PermissionAssignResultSchema))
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
    z.object({
      uuid: z.uuid(),
      permissions: z.array(z.string().min(1)).exactOptional(),
      model: ModelEnumSchema.exactOptional(),
      object_pk: z.string().min(1).exactOptional(),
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
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      uuid: z.uuid().exactOptional(),
    }),
  )
  .output(PaginatedExtraRoleObjectPermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacRoles = os
  .route({ method: 'GET', path: '/rbac/roles/', tags: ['rbac'], description: 'Role viewset' })
  .input(
    z.object({
      groups: z.uuid().exactOptional(),
      inherited: z.stringbool().exactOptional(),
      managed: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      managed__isnull: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      users: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ uuid: z.uuid() }))
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRbacRolesUuid = os
  .route({
    method: 'PUT',
    path: '/rbac/roles/{uuid}/',
    tags: ['rbac'],
    description: 'Role viewset',
  })
  .input(z.object({ uuid: z.uuid(), name: z.string().min(1) }))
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
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRbacRolesUuid = os
  .route({
    method: 'PATCH',
    path: '/rbac/roles/{uuid}/',
    tags: ['rbac'],
    description: 'Role viewset',
  })
  .input(z.object({ uuid: z.uuid(), name: z.string().min(1).exactOptional() }))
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
  .input(z.object({ uuid: z.uuid(), pk: z.int() }))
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
  .input(z.object({ uuid: z.uuid(), pk: z.int() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacRolesUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/rbac/roles/{uuid}/used_by/',
    tags: ['rbac'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
