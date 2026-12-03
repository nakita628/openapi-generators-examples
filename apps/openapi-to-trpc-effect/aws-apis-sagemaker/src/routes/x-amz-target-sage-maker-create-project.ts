import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateProjectInputSchema, CreateProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateProjectRouter = t.router({
  postXAmzTargetSageMakerCreateProject: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProjectInputSchema))
    .output(Schema.toStandardSchemaV1(CreateProjectOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
