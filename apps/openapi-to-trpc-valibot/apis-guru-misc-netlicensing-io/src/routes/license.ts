import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const licenseRouter = t.router({
  getLicense: t.procedure.output(v.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLicense: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLicenseLicenseNumber: t.procedure
    .input(v.object({ licenseNumber: v.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseLicenseNumber: t.procedure
    .input(v.object({ licenseNumber: v.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicenseLicenseNumber: t.procedure
    .input(v.object({ licenseNumber: v.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
