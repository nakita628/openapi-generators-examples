import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateStudioInputSchema, CreateStudioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceCreateStudioRouter = t.router({
  postXAmzTargetElasticMapReduceCreateStudio: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStudioInputSchema))
    .output(Schema.toStandardSchemaV1(CreateStudioOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
