import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateApplicationRequestSchema, UpdateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101UpdateApplicationRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101UpdateApplication: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
