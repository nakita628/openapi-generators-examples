import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCertificatesRequestSchema, GetCertificatesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetCertificatesRouter = t.router({
  postXAmzTargetLightsail20161128GetCertificates: t.procedure
    .input(Schema.toStandardSchemaV1(GetCertificatesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCertificatesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
