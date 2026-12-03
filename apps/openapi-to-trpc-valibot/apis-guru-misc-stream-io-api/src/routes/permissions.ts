import { initTRPC, TRPCError } from '@trpc/server'
import { GetCustomPermissionResponseSchema, ListPermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissions: t.procedure.output(ListPermissionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPermissionsId: t.procedure.output(GetCustomPermissionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
