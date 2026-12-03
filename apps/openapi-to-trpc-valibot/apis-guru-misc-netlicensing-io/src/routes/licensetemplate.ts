import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const licensetemplateRouter = t.router({
  getLicensetemplate: t.procedure.output(v.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLicensetemplate: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicensetemplateLicenseTemplateNumber: t.procedure
    .input(v.object({ licenseTemplateNumber: v.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicensetemplateLicenseTemplateNumber: t.procedure
    .input(v.object({ licenseTemplateNumber: v.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicensetemplateLicenseTemplateNumber: t.procedure
    .input(v.object({ licenseTemplateNumber: v.string(), forceCascade: v.optional(v.boolean()) }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
