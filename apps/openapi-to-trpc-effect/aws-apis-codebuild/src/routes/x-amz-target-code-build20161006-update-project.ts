import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateProjectInputSchema, UpdateProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006UpdateProjectRouter = t.router({
  postXAmzTargetCodeBuild20161006UpdateProject: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProjectInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateProjectOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
