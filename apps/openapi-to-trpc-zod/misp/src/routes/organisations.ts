import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OrganisationIdSchema,
  OrganisationListSchema,
  OrganisationSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const organisationsRouter = t.router({
  getOrganisations: t.procedure.output(OrganisationListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsViewOrganisationId: t.procedure
    .input(z.object({ organisationId: z.xor([OrganisationIdSchema, UUIDSchema]) }))
    .output(OrganisationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
