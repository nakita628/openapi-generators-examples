import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PermissionTypeSchema } from '../components'

const t = initTRPC.create()

export const permissionTypesRouter = t.router({
  getPermissionTypes: t.procedure.output(z.array(PermissionTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
