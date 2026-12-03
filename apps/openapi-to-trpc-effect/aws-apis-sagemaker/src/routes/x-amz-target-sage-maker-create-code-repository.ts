import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateCodeRepositoryInputSchema, CreateCodeRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateCodeRepositoryRouter = t.router({
  postXAmzTargetSageMakerCreateCodeRepository: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCodeRepositoryInputSchema))
    .output(Schema.toStandardSchemaV1(CreateCodeRepositoryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
