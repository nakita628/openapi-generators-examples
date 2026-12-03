import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterManagedInstanceRequestSchema,
  DeregisterManagedInstanceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeregisterManagedInstanceRouter = t.router({
  postXAmzTargetAmazonSSMDeregisterManagedInstance: t.procedure
    .input(DeregisterManagedInstanceRequestSchema)
    .output(DeregisterManagedInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
