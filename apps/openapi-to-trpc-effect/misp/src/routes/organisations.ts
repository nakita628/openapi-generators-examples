import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OrganisationIdSchema,
  OrganisationListSchema,
  OrganisationSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const organisationsRouter = t.router({
  getOrganisations: t.procedure
    .output(Schema.toStandardSchemaV1(OrganisationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsViewOrganisationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganisationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
