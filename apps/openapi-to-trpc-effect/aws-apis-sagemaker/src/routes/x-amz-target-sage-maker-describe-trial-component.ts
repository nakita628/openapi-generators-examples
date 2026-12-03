import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeTrialComponentRequestSchema,
  DescribeTrialComponentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeTrialComponentRouter = t.router({
  postXAmzTargetSageMakerDescribeTrialComponent: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeTrialComponentRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeTrialComponentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
