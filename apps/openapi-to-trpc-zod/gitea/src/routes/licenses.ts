import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LicenseTemplateInfoSchema, LicensesTemplateListEntrySchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure.output(z.array(LicensesTemplateListEntrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicensesName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(LicenseTemplateInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
