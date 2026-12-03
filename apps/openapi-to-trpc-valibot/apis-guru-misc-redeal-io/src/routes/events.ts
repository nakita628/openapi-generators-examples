import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventRecordSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.partial(
        v.object({
          company: v.string(),
          site: v.string(),
          deal: v.string(),
          type: v.picklist(['all', 'clicks', 'contacts']),
          nexttoken: v.string(),
          queryexecutionid: v.string(),
        }),
      ),
    )
    .output(v.array(EventRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
