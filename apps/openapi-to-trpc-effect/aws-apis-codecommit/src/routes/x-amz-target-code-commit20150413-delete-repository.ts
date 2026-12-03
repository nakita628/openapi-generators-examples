import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRepositoryInputSchema, DeleteRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteRepositoryRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteRepository: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRepositoryInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteRepositoryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
