import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProjectInputSchema, DeleteProjectOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006DeleteProjectRouter = t.router({
  postXAmzTargetCodeBuild20161006DeleteProject: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProjectInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteProjectOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
