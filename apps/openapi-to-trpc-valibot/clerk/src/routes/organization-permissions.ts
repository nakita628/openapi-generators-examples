import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletedObjectSchema, PermissionSchema, PermissionsSchema } from '../components'

const t = initTRPC.create()

export const organizationPermissionsRouter = t.router({
  getOrganizationPermissions: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        order_by: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(PermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationPermissions: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the permission.')),
        key: v.pipe(
          v.string(),
          v.description(
            'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the permission.')),
        ),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationPermissionsPermissionId: t.procedure
    .input(v.object({ permission_id: v.string() }))
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationPermissionsPermissionId: t.procedure
    .input(v.object({ permission_id: v.string() }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationPermissionsPermissionId: t.procedure
    .input(
      v.object({
        permission_id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the permission.'))),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the permission.')),
        ),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
