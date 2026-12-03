import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePatchGroupStateRequestSchema,
  DescribePatchGroupStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribePatchGroupStateRouter = t.router({
  postXAmzTargetAmazonSSMDescribePatchGroupState: t.procedure
    .input(DescribePatchGroupStateRequestSchema)
    .output(DescribePatchGroupStateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
