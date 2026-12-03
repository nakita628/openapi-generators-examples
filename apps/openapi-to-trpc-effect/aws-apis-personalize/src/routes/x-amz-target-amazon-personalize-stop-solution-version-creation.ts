import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopSolutionVersionCreationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeStopSolutionVersionCreationRouter = t.router({
  postXAmzTargetAmazonPersonalizeStopSolutionVersionCreation: t.procedure
    .input(Schema.toStandardSchemaV1(StopSolutionVersionCreationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
