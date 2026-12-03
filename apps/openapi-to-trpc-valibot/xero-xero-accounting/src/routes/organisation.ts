import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        OrganisationID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CISOrgSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
