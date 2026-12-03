import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RecordsResponseSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecordsField: t.procedure
    .input(z.object({ field: z.string() }))
    .output(z.array(RecordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
