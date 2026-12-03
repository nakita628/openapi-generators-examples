import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDevEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDevEndpointsRouter = t.router({
  postXAmzTargetAWSGlueGetDevEndpoints: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetDevEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
