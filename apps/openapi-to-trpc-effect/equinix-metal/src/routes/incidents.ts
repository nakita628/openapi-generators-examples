import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const incidentsRouter = t.router({
  getIncidents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
