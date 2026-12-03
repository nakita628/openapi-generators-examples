import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SkipWaitTimeForInstanceTerminationInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationRouter = t.router({
  postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTermination: t.procedure
    .input(Schema.toStandardSchemaV1(SkipWaitTimeForInstanceTerminationInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
