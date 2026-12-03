import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionsSchema, CISOrgSettingsSchema, OrganisationsSchema } from '../components'

const t = initTRPC.create()

export const OrganisationRouter = t.router({
  getOrganisation: t.procedure.output(OrganisationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationActions: t.procedure.output(ActionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationOrganisationIDCISSettings: t.procedure
    .input(z.object({ OrganisationID: z.uuid() }))
    .output(CISOrgSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
