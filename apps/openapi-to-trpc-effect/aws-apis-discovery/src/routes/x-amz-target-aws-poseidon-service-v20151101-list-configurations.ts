import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListConfigurationsRequestSchema, ListConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101ListConfigurationsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101ListConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(ListConfigurationsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListConfigurationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
