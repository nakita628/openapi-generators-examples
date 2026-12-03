import { initTRPC, TRPCError } from '@trpc/server'
import { GetLicenseResultSchema } from '../components'

const t = initTRPC.create()

export const licenseRouter = t.router({
  getLicense: t.procedure.output(GetLicenseResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLicenseRefresh: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
