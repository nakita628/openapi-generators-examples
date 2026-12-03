import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartAssociationsOnceRequestSchema,
  StartAssociationsOnceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStartAssociationsOnceRouter = t.router({
  postXAmzTargetAmazonSSMStartAssociationsOnce: t.procedure
    .input(StartAssociationsOnceRequestSchema)
    .output(StartAssociationsOnceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
