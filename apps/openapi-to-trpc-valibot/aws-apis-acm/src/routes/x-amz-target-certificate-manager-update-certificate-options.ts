import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateCertificateOptionsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerUpdateCertificateOptionsRouter = t.router({
  postXAmzTargetCertificateManagerUpdateCertificateOptions: t.procedure
    .input(UpdateCertificateOptionsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
