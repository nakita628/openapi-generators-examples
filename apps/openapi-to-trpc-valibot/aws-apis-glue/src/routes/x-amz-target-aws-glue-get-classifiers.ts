import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetClassifiersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetClassifiersRouter = t.router({
  postXAmzTargetAWSGlueGetClassifiers: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(GetClassifiersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
