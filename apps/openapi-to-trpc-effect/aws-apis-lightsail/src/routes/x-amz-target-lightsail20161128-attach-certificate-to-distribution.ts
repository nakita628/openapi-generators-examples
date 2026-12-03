import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttachCertificateToDistributionRequestSchema,
  AttachCertificateToDistributionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128AttachCertificateToDistributionRouter = t.router({
  postXAmzTargetLightsail20161128AttachCertificateToDistribution: t.procedure
    .input(Schema.toStandardSchemaV1(AttachCertificateToDistributionRequestSchema))
    .output(Schema.toStandardSchemaV1(AttachCertificateToDistributionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
