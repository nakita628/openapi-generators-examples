import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateModelQualityJobDefinitionRequestSchema,
  CreateModelQualityJobDefinitionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerCreateModelQualityJobDefinition: t.procedure
    .input(CreateModelQualityJobDefinitionRequestSchema)
    .output(CreateModelQualityJobDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
