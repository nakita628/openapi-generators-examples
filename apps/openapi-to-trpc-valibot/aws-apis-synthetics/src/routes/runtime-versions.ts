import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeRuntimeVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const runtimeVersionsRouter = t.router({
  postRuntimeVersions: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(DescribeRuntimeVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
