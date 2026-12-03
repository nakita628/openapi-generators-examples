import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OrganizationSchema, OrganizationUpdateInputSchema } from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure.output(Schema.toStandardSchemaV1(OrganizationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putOrganizations: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationUpdateInputSchema))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
