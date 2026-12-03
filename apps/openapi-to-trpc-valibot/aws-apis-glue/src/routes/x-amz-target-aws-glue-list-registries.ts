import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRegistriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListRegistriesRouter = t.router({
  postXAmzTargetAWSGlueListRegistries: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListRegistriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
