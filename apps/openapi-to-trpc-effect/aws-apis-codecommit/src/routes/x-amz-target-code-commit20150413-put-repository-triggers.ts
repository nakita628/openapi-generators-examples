import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutRepositoryTriggersInputSchema, PutRepositoryTriggersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PutRepositoryTriggersRouter = t.router({
  postXAmzTargetCodeCommit20150413PutRepositoryTriggers: t.procedure
    .input(Schema.toStandardSchemaV1(PutRepositoryTriggersInputSchema))
    .output(Schema.toStandardSchemaV1(PutRepositoryTriggersOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
