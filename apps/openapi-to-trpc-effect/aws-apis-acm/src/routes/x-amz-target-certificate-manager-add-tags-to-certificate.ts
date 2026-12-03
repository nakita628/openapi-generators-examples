import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddTagsToCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerAddTagsToCertificateRouter = t.router({
  postXAmzTargetCertificateManagerAddTagsToCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(AddTagsToCertificateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
