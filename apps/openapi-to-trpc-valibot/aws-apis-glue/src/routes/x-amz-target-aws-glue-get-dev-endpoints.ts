import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDevEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDevEndpointsRouter = t.router({
  postXAmzTargetAWSGlueGetDevEndpoints: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(GetDevEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
