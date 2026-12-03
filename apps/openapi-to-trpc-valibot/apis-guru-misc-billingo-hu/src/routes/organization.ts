import { initTRPC, TRPCError } from '@trpc/server'
import { OrganizationDataSchema } from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganization: t.procedure.output(OrganizationDataSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
