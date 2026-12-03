import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetQueryStatisticsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetQueryStatisticsRouter = t.router({
  postGetQueryStatistics: t.procedure
    .input(
      z.object({
        QueryId: z.string().length(36).meta({ description: 'The ID of the plan query operation.' }),
      }),
    )
    .output(GetQueryStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
