import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListHITsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListHITsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListHITs: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListHITsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
