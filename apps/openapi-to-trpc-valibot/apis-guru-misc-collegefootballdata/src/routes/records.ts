import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TeamRecordSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecords: t.procedure
    .input(
      v.partial(
        v.object({
          year: v.pipe(v.number(), v.integer(), v.minValue(1869)),
          team: v.string(),
          conference: v.string(),
        }),
      ),
    )
    .output(v.array(TeamRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
