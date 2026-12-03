import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HistoryExportEntitySchema } from '../components'

const t = initTRPC.create()

export const historyExportsRouter = t.router({
  postHistoryExports: t.procedure.output(HistoryExportEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHistoryExportsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(HistoryExportEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
