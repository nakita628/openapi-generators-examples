import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LicenseTemplateInfoSchema, LicensesTemplateListEntrySchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure.output(v.array(LicensesTemplateListEntrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicensesName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(LicenseTemplateInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
