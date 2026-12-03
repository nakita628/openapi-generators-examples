import { initTRPC, TRPCError } from '@trpc/server'
import { PutAccountConfigurationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerPutAccountConfigurationRouter = t.router({
  postXAmzTargetCertificateManagerPutAccountConfiguration: t.procedure
    .input(PutAccountConfigurationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
