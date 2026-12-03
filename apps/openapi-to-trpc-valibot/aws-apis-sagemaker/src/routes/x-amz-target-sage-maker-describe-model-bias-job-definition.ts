import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeModelBiasJobDefinitionRequestSchema,
  DescribeModelBiasJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelBiasJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDescribeModelBiasJobDefinition: t.procedure
    .input(DescribeModelBiasJobDefinitionRequestSchema)
    .output(DescribeModelBiasJobDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
