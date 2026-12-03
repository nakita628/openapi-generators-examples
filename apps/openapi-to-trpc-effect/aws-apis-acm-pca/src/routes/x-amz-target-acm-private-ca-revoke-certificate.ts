import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RevokeCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCARevokeCertificateRouter = t.router({
  postXAmzTargetACMPrivateCARevokeCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(RevokeCertificateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
