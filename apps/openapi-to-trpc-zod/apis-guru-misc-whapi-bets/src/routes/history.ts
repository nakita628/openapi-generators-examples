import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BetHistoryResponseSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistory: t.procedure
    .input(
      z.object({
        dateFrom: z.string().regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        dateTo: z.string().regex(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        fields: z.array(z.string()).exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.number().default(1).exactOptional(),
        pageSize: z.number().default(100).exactOptional(),
        sort: z.string().default('transDateTime,asc').exactOptional(),
        settled: z.boolean().exactOptional(),
      }),
    )
    .output(BetHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
