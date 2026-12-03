import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, RoleSchema, RolesSchema } from '../components'

const t = initTRPC.create()

export const organizationRolesRouter = t.router({
  getOrganizationRoles: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        order_by: v.optional(v.string(), '-created_at'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(RolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationRoles: t.procedure
    .input(
      v.strictObject({
        name: v.pipe(v.string(), v.description('The name of the new organization role')),
        key: v.pipe(
          v.string(),
          v.description(
            "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional description for the role')),
        ),
        permissions: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Array of permission IDs to assign to the role'),
          ),
        ),
        include_in_initial_role_set: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether this role should be included in the initial role set'),
          ),
        ),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationRolesOrganizationRoleId: t.procedure
    .input(v.object({ organization_role_id: v.string() }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationRolesOrganizationRoleId: t.procedure
    .input(v.object({ organization_role_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationRolesOrganizationRoleId: t.procedure
    .input(
      v.object({
        organization_role_id: v.string(),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The new name for the organization role')),
        ),
        key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional description for the role')),
        ),
        permissions: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
            ),
          ),
        ),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationRolesOrganizationRoleIdPermissionsPermissionId: t.procedure
    .input(v.object({ organization_role_id: v.string(), permission_id: v.string() }))
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId: t.procedure
    .input(v.object({ organization_role_id: v.string(), permission_id: v.string() }))
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
