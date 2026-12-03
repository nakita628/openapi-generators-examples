import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRepositoryInputSchema, GetRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetRepositoryRouter = t.router({
  postXAmzTargetCodeCommit20150413GetRepository: t.procedure
    .input(Schema.toStandardSchemaV1(GetRepositoryInputSchema))
    .output(Schema.toStandardSchemaV1(GetRepositoryOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
