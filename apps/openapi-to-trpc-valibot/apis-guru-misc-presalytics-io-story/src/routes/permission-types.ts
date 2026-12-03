import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PermissionTypeSchema } from '../components'

const t = initTRPC.create()

export const permissionTypesRouter = t.router({
  getPermissionTypes: t.procedure.output(v.array(PermissionTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
