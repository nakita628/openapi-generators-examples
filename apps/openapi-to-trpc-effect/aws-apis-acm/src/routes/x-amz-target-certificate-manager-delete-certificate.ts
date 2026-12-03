import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerDeleteCertificateRouter = t.router({
  postXAmzTargetCertificateManagerDeleteCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCertificateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
