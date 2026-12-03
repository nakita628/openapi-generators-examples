import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateRepositoryInputSchema, CreateRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreateRepositoryRouter = t.router({
  postXAmzTargetCodeCommit20150413CreateRepository: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRepositoryInputSchema))
    .output(Schema.toStandardSchemaV1(CreateRepositoryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
