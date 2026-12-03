import { initTRPC, TRPCError } from '@trpc/server'
import {
  IncreaseReplicationFactorRequestSchema,
  IncreaseReplicationFactorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3IncreaseReplicationFactorRouter = t.router({
  postXAmzTargetAmazonDAXV3IncreaseReplicationFactor: t.procedure
    .input(IncreaseReplicationFactorRequestSchema)
    .output(IncreaseReplicationFactorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
