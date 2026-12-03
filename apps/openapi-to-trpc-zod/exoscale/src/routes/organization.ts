import { initTRPC, TRPCError } from '@trpc/server'
import { OrganizationSchema } from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganization: t.procedure.output(OrganizationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
