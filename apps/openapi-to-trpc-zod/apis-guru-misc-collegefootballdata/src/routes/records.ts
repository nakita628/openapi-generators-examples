import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TeamRecordSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecords: t.procedure
    .input(
      z.object({
        year: z.int().min(1869).exactOptional(),
        team: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(TeamRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
