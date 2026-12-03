import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, PermissionSchema, PermissionsSchema } from '../components'

const t = initTRPC.create()

export const organizationPermissionsRouter = t.router({
  getOrganizationPermissions: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(PermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationPermissions: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the permission.' }),
        key: z
          .string()
          .meta({
            description:
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          }),
        description: z
          .string()
          .meta({ description: 'A description of the permission.' })
          .exactOptional(),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationPermissionsPermissionId: t.procedure
    .input(z.object({ permission_id: z.string() }))
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationPermissionsPermissionId: t.procedure
    .input(z.object({ permission_id: z.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationPermissionsPermissionId: t.procedure
    .input(
      z.object({
        permission_id: z.string(),
        name: z.string().meta({ description: 'The name of the permission.' }).exactOptional(),
        key: z
          .string()
          .meta({
            description:
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the permission.' })
          .exactOptional(),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
