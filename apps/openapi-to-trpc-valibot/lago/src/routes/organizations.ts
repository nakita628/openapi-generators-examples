import { initTRPC, TRPCError } from '@trpc/server'
import { OrganizationSchema, OrganizationUpdateInputSchema } from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure.output(OrganizationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putOrganizations: t.procedure
    .input(OrganizationUpdateInputSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
