import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventTypeSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const eventTypesRouter = t.router({
  getEventTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(EventTypeSchema), meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
