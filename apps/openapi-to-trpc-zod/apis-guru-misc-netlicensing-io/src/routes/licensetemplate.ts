import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const licensetemplateRouter = t.router({
  getLicensetemplate: t.procedure.output(z.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLicensetemplate: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicensetemplateLicenseTemplateNumber: t.procedure
    .input(z.object({ licenseTemplateNumber: z.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicensetemplateLicenseTemplateNumber: t.procedure
    .input(z.object({ licenseTemplateNumber: z.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicensetemplateLicenseTemplateNumber: t.procedure
    .input(
      z.object({ licenseTemplateNumber: z.string(), forceCascade: z.boolean().exactOptional() }),
    )
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
