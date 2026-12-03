import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeRegistriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDescribeRegistriesRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDescribeRegistries: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(DescribeRegistriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
