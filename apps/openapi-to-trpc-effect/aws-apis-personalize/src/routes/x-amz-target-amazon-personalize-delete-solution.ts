import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSolutionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteSolutionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteSolution: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSolutionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
