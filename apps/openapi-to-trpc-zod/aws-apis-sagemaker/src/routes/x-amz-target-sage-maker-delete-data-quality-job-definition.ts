import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDataQualityJobDefinitionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteDataQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteDataQualityJobDefinition: t.procedure
    .input(DeleteDataQualityJobDefinitionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
