import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DetachCertificateFromDistributionRequestSchema,
  DetachCertificateFromDistributionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DetachCertificateFromDistributionRouter = t.router({
  postXAmzTargetLightsail20161128DetachCertificateFromDistribution: t.procedure
    .input(Schema.toStandardSchemaV1(DetachCertificateFromDistributionRequestSchema))
    .output(Schema.toStandardSchemaV1(DetachCertificateFromDistributionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
