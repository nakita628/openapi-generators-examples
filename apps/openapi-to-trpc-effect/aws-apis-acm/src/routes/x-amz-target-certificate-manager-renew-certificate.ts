import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RenewCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerRenewCertificateRouter = t.router({
  postXAmzTargetCertificateManagerRenewCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(RenewCertificateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
