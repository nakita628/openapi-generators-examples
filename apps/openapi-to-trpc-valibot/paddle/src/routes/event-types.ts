import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventTypeSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const eventTypesRouter = t.router({
  getEventTypes: t.procedure
    .output(v.object({ data: v.array(EventTypeSchema), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
