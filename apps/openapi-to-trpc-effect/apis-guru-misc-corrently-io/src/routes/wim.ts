import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const wimRouter = t.router({
  getWimStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ vid: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wim_started: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Starting time of process',
              jsonSchemaExamples: [1615914297977],
            }),
          ),
          wim_status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Latest Status',
              jsonSchemaExamples: ['Erfolgreiche Prüfung'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
