import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventResponseSchema } from '../components'

const t = initTRPC.create()

export const eventIdsRouter = t.router({
  getEventIds: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EventResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
