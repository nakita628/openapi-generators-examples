import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterCertificateRequestSchema,
  DeregisterCertificateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeregisterCertificateRouter = t.router({
  postXAmzTargetDirectoryService20150416DeregisterCertificate: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterCertificateRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterCertificateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
