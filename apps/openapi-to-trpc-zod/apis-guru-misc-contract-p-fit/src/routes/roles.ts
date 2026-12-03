import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PermissionsModelSchema, RoleModelGetSchema, RoleModelPostSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure.output(z.array(RoleModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRoles: t.procedure
    .input(RoleModelPostSchema)
    .output(RoleModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleId: t.procedure
    .input(z.object({ role_id: z.string() }))
    .output(RoleModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleId: t.procedure.input(z.object({ role_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRolesRoleId: t.procedure
    .input(
      z.object({
        role_id: z.string(),
        name: z.string().exactOptional(),
        permissions: PermissionsModelSchema.exactOptional(),
      }),
    )
    .output(RoleModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
