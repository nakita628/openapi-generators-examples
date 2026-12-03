import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCertificateMessageSchema, DeleteCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteCertificateRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCertificateMessageSchema))
    .output(Schema.toStandardSchemaV1(DeleteCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
