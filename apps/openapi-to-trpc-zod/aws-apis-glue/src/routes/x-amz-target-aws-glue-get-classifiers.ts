import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetClassifiersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetClassifiersRouter = t.router({
  postXAmzTargetAWSGlueGetClassifiers: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetClassifiersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
