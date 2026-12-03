import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PortainerRoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure.output(v.array(PortainerRoleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
