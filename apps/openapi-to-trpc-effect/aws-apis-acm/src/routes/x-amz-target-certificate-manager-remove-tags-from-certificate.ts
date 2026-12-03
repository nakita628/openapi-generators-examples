import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveTagsFromCertificateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerRemoveTagsFromCertificateRouter = t.router({
  postXAmzTargetCertificateManagerRemoveTagsFromCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTagsFromCertificateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
