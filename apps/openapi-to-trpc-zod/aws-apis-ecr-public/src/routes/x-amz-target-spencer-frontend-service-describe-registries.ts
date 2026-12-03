import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeRegistriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceDescribeRegistriesRouter = t.router({
  postXAmzTargetSpencerFrontendServiceDescribeRegistries: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(DescribeRegistriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
