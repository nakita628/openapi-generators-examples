import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRepositoryNameInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateRepositoryNameRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateRepositoryName: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRepositoryNameInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
