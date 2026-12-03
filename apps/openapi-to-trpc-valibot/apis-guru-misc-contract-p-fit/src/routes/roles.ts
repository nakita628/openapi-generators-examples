import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PermissionsModelSchema, RoleModelGetSchema, RoleModelPostSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure.output(v.array(RoleModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRoles: t.procedure
    .input(RoleModelPostSchema)
    .output(RoleModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleId: t.procedure
    .input(v.object({ role_id: v.string() }))
    .output(RoleModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleId: t.procedure.input(v.object({ role_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRolesRoleId: t.procedure
    .input(
      v.object({
        role_id: v.string(),
        name: v.optional(v.string()),
        permissions: v.optional(PermissionsModelSchema),
      }),
    )
    .output(RoleModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
