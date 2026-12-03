import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeVcenterClientsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeVcenterClientsRouter = t.router({
  getDescribeVcenterClients: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          nextToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        }),
      ),
    )
    .output(DescribeVcenterClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
