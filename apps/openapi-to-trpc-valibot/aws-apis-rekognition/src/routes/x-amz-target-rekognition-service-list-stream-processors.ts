import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListStreamProcessorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListStreamProcessorsRouter = t.router({
  postXAmzTargetRekognitionServiceListStreamProcessors: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListStreamProcessorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
