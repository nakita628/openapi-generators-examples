import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetApplicationsInputSchema, BatchGetApplicationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006BatchGetApplicationsRouter = t.router({
  postXAmzTargetCodeDeploy20141006BatchGetApplications: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetApplicationsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetApplicationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
