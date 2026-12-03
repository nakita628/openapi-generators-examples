import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const schemasRouter = t.router({
  getSchemasRegistrations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSchemasRegistrationsRegistrationSchemaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_schema_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
