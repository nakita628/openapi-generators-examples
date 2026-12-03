import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCollectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListCollectionsRouter = t.router({
  postXAmzTargetRekognitionServiceListCollections: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCollectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
