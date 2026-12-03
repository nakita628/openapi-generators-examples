import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateCodeRepositoryInputSchema, UpdateCodeRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateCodeRepositoryRouter = t.router({
  postXAmzTargetSageMakerUpdateCodeRepository: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCodeRepositoryInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateCodeRepositoryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
