import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DetailRecordsSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const detailRecordsRouter = t.router({
  getDetailRecords: t.procedure
    .input(
      z.object({
        'filter[record_type]': z.string(),
        'filter[date_range]': z.string().exactOptional(),
        filter: z.any().exactOptional(),
        'page[number]': z.int32().min(1).default(1).exactOptional(),
        'page[size]': z.int32().min(1).max(50).default(20).exactOptional(),
        sort: z.array(z.string()).exactOptional(),
      }),
    )
    .output(DetailRecordsSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
