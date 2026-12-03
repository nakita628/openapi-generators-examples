import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteCodeRepositoryInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteCodeRepositoryRouter = t.router({
  postXAmzTargetSageMakerDeleteCodeRepository: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteCodeRepositoryInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
