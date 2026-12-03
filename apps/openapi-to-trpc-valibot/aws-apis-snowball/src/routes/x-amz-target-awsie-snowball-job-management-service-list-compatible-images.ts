import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCompatibleImagesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImages: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListCompatibleImagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
