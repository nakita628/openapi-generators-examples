import { initTRPC, TRPCError } from '@trpc/server'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const utilityRouter = t.router({
  getUtilityLicenseTypes: t.procedure.output(NetlicensingSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUtilityLicensingModels: t.procedure.output(NetlicensingSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
