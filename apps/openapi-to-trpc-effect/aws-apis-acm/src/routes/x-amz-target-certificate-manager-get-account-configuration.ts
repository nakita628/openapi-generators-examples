import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAccountConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerGetAccountConfigurationRouter = t.router({
  postXAmzTargetCertificateManagerGetAccountConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(GetAccountConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
