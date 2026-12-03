import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RecordsResponseSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecordsField: t.procedure
    .input(v.object({ field: v.string() }))
    .output(v.array(RecordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
