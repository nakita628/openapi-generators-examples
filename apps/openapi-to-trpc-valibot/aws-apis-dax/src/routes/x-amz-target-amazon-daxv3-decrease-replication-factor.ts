import { initTRPC, TRPCError } from '@trpc/server'
import {
  DecreaseReplicationFactorRequestSchema,
  DecreaseReplicationFactorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DecreaseReplicationFactorRouter = t.router({
  postXAmzTargetAmazonDAXV3DecreaseReplicationFactor: t.procedure
    .input(DecreaseReplicationFactorRequestSchema)
    .output(DecreaseReplicationFactorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
