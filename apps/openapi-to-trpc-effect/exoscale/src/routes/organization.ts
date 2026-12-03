import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrganizationSchema } from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganization: t.procedure.output(Schema.toStandardSchemaV1(OrganizationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
