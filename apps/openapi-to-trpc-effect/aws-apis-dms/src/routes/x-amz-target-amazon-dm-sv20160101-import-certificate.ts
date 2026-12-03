import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportCertificateMessageSchema, ImportCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ImportCertificateRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ImportCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(ImportCertificateMessageSchema))
    .output(Schema.toStandardSchemaV1(ImportCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
