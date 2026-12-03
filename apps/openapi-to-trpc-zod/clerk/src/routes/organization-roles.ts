import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, RoleSchema, RolesSchema } from '../components'

const t = initTRPC.create()

export const organizationRolesRouter = t.router({
  getOrganizationRoles: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(RolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationRoles: t.procedure
    .input(
      z.strictObject({
        name: z.string().meta({ description: 'The name of the new organization role' }),
        key: z
          .string()
          .meta({
            description:
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          }),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role' })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Array of permission IDs to assign to the role' })
          .exactOptional(),
        include_in_initial_role_set: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether this role should be included in the initial role set' })
          .exactOptional(),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationRolesOrganizationRoleId: t.procedure
    .input(z.object({ organization_role_id: z.string() }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationRolesOrganizationRoleId: t.procedure
    .input(z.object({ organization_role_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationRolesOrganizationRoleId: t.procedure
    .input(
      z.object({
        organization_role_id: z.string(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The new name for the organization role' })
          .exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({
            description:
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Optional description for the role' })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
          })
          .exactOptional(),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationRolesOrganizationRoleIdPermissionsPermissionId: t.procedure
    .input(z.object({ organization_role_id: z.string(), permission_id: z.string() }))
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId: t.procedure
    .input(z.object({ organization_role_id: z.string(), permission_id: z.string() }))
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
