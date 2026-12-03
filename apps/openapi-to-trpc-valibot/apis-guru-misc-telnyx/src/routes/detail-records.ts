import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DetailRecordsSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const detailRecordsRouter = t.router({
  getDetailRecords: t.procedure
    .input(
      v.object({
        'filter[record_type]': v.string(),
        'filter[date_range]': v.optional(v.string()),
        filter: v.optional(v.any()),
        'page[number]': v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          1,
        ),
        'page[size]': v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(50),
          ),
          20,
        ),
        sort: v.optional(v.array(v.string())),
      }),
    )
    .output(DetailRecordsSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
