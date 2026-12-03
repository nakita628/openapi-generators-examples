import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TestRepositoryTriggersInputSchema,
  TestRepositoryTriggersOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413TestRepositoryTriggersRouter = t.router({
  postXAmzTargetCodeCommit20150413TestRepositoryTriggers: t.procedure
    .input(Schema.toStandardSchemaV1(TestRepositoryTriggersInputSchema))
    .output(Schema.toStandardSchemaV1(TestRepositoryTriggersOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
