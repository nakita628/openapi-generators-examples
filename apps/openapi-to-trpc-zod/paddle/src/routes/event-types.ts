import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventTypeSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const eventTypesRouter = t.router({
  getEventTypes: t.procedure
    .output(z.object({ data: z.array(EventTypeSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
