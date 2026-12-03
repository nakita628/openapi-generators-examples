import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HistoricalListingSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistoryCarUkVrm: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        vrm: z.string(),
        page: z.number().exactOptional(),
        include_duplicates: z.boolean().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(z.array(HistoricalListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHistoryCarVin: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        vin: z.string().min(10),
        fields: z.string().exactOptional(),
        page: z.number().exactOptional(),
        include_duplicates: z.boolean().exactOptional(),
        sort_order: z.enum(['asc', 'desc', 'ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(z.array(HistoricalListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
