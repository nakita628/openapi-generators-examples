import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetApplicationRevisionsInputSchema,
  BatchGetApplicationRevisionsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetApplicationRevisions: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetApplicationRevisionsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetApplicationRevisionsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
