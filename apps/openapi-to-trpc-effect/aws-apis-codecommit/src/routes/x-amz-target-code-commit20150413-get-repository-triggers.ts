import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRepositoryTriggersInputSchema, GetRepositoryTriggersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetRepositoryTriggersRouter = t.router({
  postXAmzTargetCodeCommit20150413GetRepositoryTriggers: t.procedure
    .input(Schema.toStandardSchemaV1(GetRepositoryTriggersInputSchema))
    .output(Schema.toStandardSchemaV1(GetRepositoryTriggersOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
