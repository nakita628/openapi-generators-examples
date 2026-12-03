import { initTRPC, TRPCError } from '@trpc/server'
import { SellingPrivilegesSchema } from '../components'

const t = initTRPC.create()

export const privilegeRouter = t.router({
  getPrivilege: t.procedure.output(SellingPrivilegesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
