import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  getInstitutions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInstitutionsInstitutionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstitutionsInstitutionIdNodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstitutionsInstitutionIdRegistrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstitutionsInstitutionIdUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
