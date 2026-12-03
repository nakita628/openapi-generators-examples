import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCustomPermissionResponseSchema, ListPermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissions: t.procedure
    .output(Schema.toStandardSchemaV1(ListPermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionsId: t.procedure
    .output(Schema.toStandardSchemaV1(GetCustomPermissionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
