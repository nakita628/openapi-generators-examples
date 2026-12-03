import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      codename: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      codename: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      model: v.pipe(v.string(), v.minCodePoints(1)),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      codename: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      model: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(CustomPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacEndpoints = os
  .route({ method: 'GET', path: '/rbac/endpoints/', tags: ['rbac'] })
  .output(v.array(EndpointSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacInitialPermissions = os
  .route({
    method: 'GET',
    path: '/rbac/initial_permissions/',
    tags: ['rbac'],
    description: 'InitialPermissions viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
      role: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      permissions: v.optional(v.array(v.pipe(v.number(), v.integer()))),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150))),
      role: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      permissions: v.optional(v.array(v.pipe(v.number(), v.integer()))),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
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
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      check_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      check_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expression: v.pipe(v.string(), v.minCodePoints(1)),
      endpoints: v.array(v.pipe(v.string(), v.minCodePoints(1))),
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
  .input(
    v.object({
      check_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      check_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expression: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      endpoints: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
  .input(
    v.object({
      check_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacPermissions = os
  .route({
    method: 'GET',
    path: '/rbac/permissions/',
    tags: ['rbac'],
    description: 'Read-only list of all permissions, filterable by model and app',
  })
  .input(
    v.object({
      codename: v.optional(v.string()),
      content_type__app_label: v.optional(v.string()),
      content_type__model: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      role: v.optional(v.string()),
      search: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      model: v.string(),
      object_pk: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      permissions: v.array(v.pipe(v.string(), v.minCodePoints(1))),
      model: v.optional(ModelEnumSchema),
      object_pk: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(v.array(PermissionAssignResultSchema))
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
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      permissions: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      model: v.optional(ModelEnumSchema),
      object_pk: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(PaginatedExtraRoleObjectPermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacRoles = os
  .route({ method: 'GET', path: '/rbac/roles/', tags: ['rbac'], description: 'Role viewset' })
  .input(
    v.object({
      groups: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      inherited: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      managed: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      managed__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      users: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRbacRolesUuid = os
  .route({
    method: 'PATCH',
    path: '/rbac/roles/{uuid}/',
    tags: ['rbac'],
    description: 'Role viewset',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pk: v.pipe(v.number(), v.integer()),
    }),
  )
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pk: v.pipe(v.number(), v.integer()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRbacRolesUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/rbac/roles/{uuid}/used_by/',
    tags: ['rbac'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
