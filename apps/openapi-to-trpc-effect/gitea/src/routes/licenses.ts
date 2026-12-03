import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LicenseTemplateInfoSchema, LicensesTemplateListEntrySchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LicensesTemplateListEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicensesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(LicenseTemplateInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
