import { initTRPC, TRPCError } from '@trpc/server'
import {
  AttachCertificateToDistributionRequestSchema,
  AttachCertificateToDistributionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachCertificateToDistributionRouter = t.router({
  postXAmzTargetLightsail20161128AttachCertificateToDistribution: t.procedure
    .input(AttachCertificateToDistributionRequestSchema)
    .output(AttachCertificateToDistributionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
