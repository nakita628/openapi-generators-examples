import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const endpointRouter = t.router({
  getEndpoint: t.procedure
    .input(
      v.partial(
        v.object({ endpointType: v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128)) }),
      ),
    )
    .output(DescribeEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
