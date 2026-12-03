import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HistoryExportEntitySchema } from '../components'

const t = initTRPC.create()

export const historyExportsRouter = t.router({
  postHistoryExports: t.procedure.output(HistoryExportEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHistoryExportsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(HistoryExportEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
