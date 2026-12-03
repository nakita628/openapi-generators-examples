import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventListSchema, EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
