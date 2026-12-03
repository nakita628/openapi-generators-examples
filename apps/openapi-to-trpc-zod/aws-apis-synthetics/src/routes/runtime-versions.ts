import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeRuntimeVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const runtimeVersionsRouter = t.router({
  postRuntimeVersions: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(DescribeRuntimeVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
