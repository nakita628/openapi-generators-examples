import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCollectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListCollectionsRouter = t.router({
  postXAmzTargetRekognitionServiceListCollections: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListCollectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
