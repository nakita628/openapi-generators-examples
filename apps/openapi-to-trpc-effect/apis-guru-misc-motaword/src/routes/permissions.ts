import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PermissionListSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissions: t.procedure.output(Schema.toStandardSchemaV1(PermissionListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
