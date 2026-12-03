import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCompatibleImagesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImages: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCompatibleImagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
