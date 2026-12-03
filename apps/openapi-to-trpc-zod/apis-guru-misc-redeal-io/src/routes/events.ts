import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventRecordSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        company: z.string().exactOptional(),
        site: z.string().exactOptional(),
        deal: z.string().exactOptional(),
        type: z.enum(['all', 'clicks', 'contacts']).exactOptional(),
        nexttoken: z.string().exactOptional(),
        queryexecutionid: z.string().exactOptional(),
      }),
    )
    .output(z.array(EventRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
