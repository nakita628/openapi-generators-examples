import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PermissionTypeSchema } from '../components'

const t = initTRPC.create()

export const permissionTypesRouter = t.router({
  getPermissionTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PermissionTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
