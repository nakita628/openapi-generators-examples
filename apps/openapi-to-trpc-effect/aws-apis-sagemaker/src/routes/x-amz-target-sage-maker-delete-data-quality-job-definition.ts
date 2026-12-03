import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDataQualityJobDefinitionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteDataQualityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteDataQualityJobDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDataQualityJobDefinitionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
