import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutAccountConfigurationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerPutAccountConfigurationRouter = t.router({
  postXAmzTargetCertificateManagerPutAccountConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(PutAccountConfigurationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
