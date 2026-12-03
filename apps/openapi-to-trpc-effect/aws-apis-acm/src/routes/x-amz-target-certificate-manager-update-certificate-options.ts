import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateCertificateOptionsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerUpdateCertificateOptionsRouter = t.router({
  postXAmzTargetCertificateManagerUpdateCertificateOptions: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCertificateOptionsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
