import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDomainRequestSchema, DescribeDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeDomainRouter = t.router({
  postXAmzTargetSageMakerDescribeDomain: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
