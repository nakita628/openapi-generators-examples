import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PortainerRoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure.output(z.array(PortainerRoleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
