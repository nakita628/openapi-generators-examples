import { initTRPC, TRPCError } from '@trpc/server'
import {
  DetachCertificateFromDistributionRequestSchema,
  DetachCertificateFromDistributionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DetachCertificateFromDistributionRouter = t.router({
  postXAmzTargetLightsail20161128DetachCertificateFromDistribution: t.procedure
    .input(DetachCertificateFromDistributionRequestSchema)
    .output(DetachCertificateFromDistributionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
