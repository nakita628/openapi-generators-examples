import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionsSchema, CISOrgSettingsSchema, OrganisationsSchema } from '../components'

const t = initTRPC.create()

export const OrganisationRouter = t.router({
  getOrganisation: t.procedure.output(Schema.toStandardSchemaV1(OrganisationsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationActions: t.procedure.output(Schema.toStandardSchemaV1(ActionsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationOrganisationIDCISSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ OrganisationID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CISOrgSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
