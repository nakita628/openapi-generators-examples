import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateProjectInputSchema, UpdateProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateProjectRouter = t.router({
  postXAmzTargetSageMakerUpdateProject: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProjectInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateProjectOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
