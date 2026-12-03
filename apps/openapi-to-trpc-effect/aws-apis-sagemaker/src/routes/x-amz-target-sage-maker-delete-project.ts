import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProjectInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteProjectRouter = t.router({
  postXAmzTargetSageMakerDeleteProject: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProjectInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
