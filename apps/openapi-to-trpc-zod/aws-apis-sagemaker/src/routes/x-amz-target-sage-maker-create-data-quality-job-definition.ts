import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDataQualityJobDefinitionRequestSchema,
  CreateDataQualityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateDataQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerCreateDataQualityJobDefinition: t.procedure
    .input(CreateDataQualityJobDefinitionRequestSchema)
    .output(CreateDataQualityJobDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
