import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTerminologiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListTerminologiesRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListTerminologies: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListTerminologiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
