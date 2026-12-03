import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetQueryStatisticsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetQueryStatisticsRouter = t.router({
  postGetQueryStatistics: t.procedure
    .input(
      v.object({
        QueryId: v.pipe(
          v.pipe(v.string(), v.codePoints(36)),
          v.description('The ID of the plan query operation.'),
        ),
      }),
    )
    .output(GetQueryStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
