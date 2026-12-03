import { initTRPC, TRPCError } from '@trpc/server'
import {
  TestRepositoryTriggersInputSchema,
  TestRepositoryTriggersOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413TestRepositoryTriggersRouter = t.router({
  postXAmzTargetCodeCommit20150413TestRepositoryTriggers: t.procedure
    .input(TestRepositoryTriggersInputSchema)
    .output(TestRepositoryTriggersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
